"""Command-line tools.

    python -m app.cli init-db
    python -m app.cli create-admin --email you@example.com --name "Your Name"
    python -m app.cli seed path/to/seed.json [--only-missing]
"""

import argparse
import getpass
import json
import os
import sys
from collections import Counter
from pathlib import Path


def cmd_init_db(_: argparse.Namespace) -> int:
    from app.db import init_db

    init_db()
    print("Tables created (existing tables left untouched).")
    return 0


def cmd_create_admin(args: argparse.Namespace) -> int:
    from sqlalchemy import select

    from app.auth import hash_password
    from app.db import SessionLocal
    from app.models import User

    email = args.email.strip().lower()
    password = os.environ.get("ADMIN_PASSWORD")
    if not password:
        password = getpass.getpass("Password (min 10 chars): ")
        if password != getpass.getpass("Repeat password: "):
            print("Passwords do not match.", file=sys.stderr)
            return 1
    if len(password) < 10:
        print("Password must be at least 10 characters.", file=sys.stderr)
        return 1

    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        created = user is None
        if created:
            user = User(email=email)
            db.add(user)
        user.name = args.name
        user.password_hash = hash_password(password)
        user.role = "admin"
        user.is_active = True
        db.commit()
        print(f"{'Created' if created else 'Updated'} admin {email} (id={user.id}).")
    return 0


def cmd_seed(args: argparse.Namespace) -> int:
    from sqlalchemy import select

    from app.db import SessionLocal
    from app.models import Document, utcnow
    from app.services import TYPE_RE, add_revision, validate_data, validate_slug

    path = Path(args.path)
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"Cannot read seed file: {exc}", file=sys.stderr)
        return 1
    docs = payload.get("documents") if isinstance(payload, dict) else None
    if not isinstance(docs, list):
        print('Seed file must look like {"documents": [...]}', file=sys.stderr)
        return 1

    # Validate everything before writing anything.
    errors = []
    for i, d in enumerate(docs):
        try:
            if not isinstance(d, dict):
                raise ValueError("entry must be an object")
            if not TYPE_RE.match(str(d.get("type", ""))) or len(d["type"]) > 64:
                raise ValueError(f"invalid type {d.get('type')!r}")
            validate_slug(str(d.get("slug", "")))
            validate_data(d.get("data"))
        except (ValueError, KeyError) as exc:
            errors.append(f"  documents[{i}] ({d.get('type') if isinstance(d, dict) else '?'}/"
                          f"{d.get('slug') if isinstance(d, dict) else '?'}): {exc}")
    if errors:
        print("Seed file has invalid entries:\n" + "\n".join(errors), file=sys.stderr)
        return 1

    stats: dict[str, Counter] = {}
    with SessionLocal() as db:
        now = utcnow()
        for d in docs:
            t, slug = d["type"], d["slug"]
            c = stats.setdefault(t, Counter())
            doc = db.scalar(select(Document).where(Document.type == t, Document.slug == slug))
            if doc is not None and args.only_missing:
                c["skipped"] += 1
                continue
            if doc is None:
                doc = Document(type=t, slug=slug, created_at=now)
                db.add(doc)
                c["created"] += 1
            else:
                c["updated"] += 1
            doc.title = str(d.get("title") or slug)[:255]
            doc.sort_order = int(d.get("sort_order") or 0)
            doc.data = d["data"]
            doc.published_data = d["data"]
            doc.status = "published"
            doc.published_at = now
            doc.updated_at = now
            db.flush()
            add_revision(db, doc, "create", None)
        db.commit()

    width = max([len(t) for t in stats] + [4])
    print(f"{'type':<{width}}  created  updated  skipped")
    for t in sorted(stats):
        c = stats[t]
        print(f"{t:<{width}}  {c['created']:>7}  {c['updated']:>7}  {c['skipped']:>7}")
    total = sum(stats.values(), Counter())
    print(f"{'TOTAL':<{width}}  {total['created']:>7}  {total['updated']:>7}  {total['skipped']:>7}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m app.cli", description="Zinopha CMS tools")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("init-db", help="create database tables")
    p.set_defaults(func=cmd_init_db)

    p = sub.add_parser(
        "create-admin",
        help="create or update an admin user (password via prompt or ADMIN_PASSWORD env)",
    )
    p.add_argument("--email", required=True)
    p.add_argument("--name", required=True)
    p.set_defaults(func=cmd_create_admin)

    p = sub.add_parser("seed", help="upsert + publish documents from a seed JSON file")
    p.add_argument("path", help='JSON file shaped {"documents": [{type, slug, title, sort_order, data}]}')
    p.add_argument(
        "--only-missing",
        action="store_true",
        help="skip documents that already exist (keep editors' changes)",
    )
    p.set_defaults(func=cmd_seed)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
