"use client";

import { useCallback, useEffect, useState } from "react";
import { useMe } from "@/components/admin/Shell";
import { Btn, Empty, PageTitle, Spinner, timeAgo, useToast } from "@/components/admin/ui";
import { api, type User } from "@/lib/cms/client";

export default function Users() {
  const me = useMe();
  const toast = useToast();
  const [items, setItems] = useState<User[] | null>(null);
  const [adding, setAdding] = useState(false);

  const load = useCallback(() => api<User[]>("users").then(setItems).catch((e) => toast("error", e.message)), [toast]);
  useEffect(() => {
    load();
  }, [load]);

  async function update(u: User, patch: Partial<User> & { password?: string }) {
    try {
      await api(`users/${u.id}`, { method: "PATCH", json: patch });
      toast("ok", "User updated");
      load();
    } catch (e) {
      toast("error", (e as Error).message);
    }
  }

  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try {
      await api("users", { method: "POST", json: { name: f.get("name"), email: f.get("email"), password: f.get("password"), role: f.get("role") } });
      toast("ok", "User added — share the password with them securely");
      setAdding(false);
      load();
    } catch (err) {
      toast("error", (err as Error).message);
    }
  }

  if (me && me.role !== "admin") return <Empty title="Admins only" text="Ask an admin to manage team members." />;
  const field = "w-full rounded-lg px-3 py-2 text-sm ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-brand-violet";

  return (
    <>
      <PageTitle title="Users" subtitle="Admins can manage everything. Editors can edit and publish content but can't manage users, delete pages or delete leads." actions={<Btn variant="primary" onClick={() => setAdding((a) => !a)}>{adding ? "Cancel" : "+ Add user"}</Btn>} />
      {adding && (
        <form onSubmit={add} className="mb-6 grid gap-3 rounded-2xl bg-white p-5 ring-1 ring-line md:grid-cols-5">
          <input name="name" required placeholder="Full name" className={field} />
          <input name="email" type="email" required placeholder="Email" className={field} />
          <input name="password" type="password" required minLength={10} placeholder="Password (10+ characters)" autoComplete="new-password" className={field} />
          <select name="role" className={field} defaultValue="editor">
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
          <Btn variant="primary" type="submit">Create user</Btn>
        </form>
      )}
      {!items ? (
        <Spinner />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-soft text-[12px] uppercase tracking-[0.06em] text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="hidden px-4 py-3 font-semibold md:table-cell">Last sign-in</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => {
                const self = u.id === me?.id;
                return (
                  <tr key={u.id} className={`border-t border-line ${u.is_active ? "" : "opacity-50"}`}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">{u.name} {self && <span className="text-[12px] font-normal text-muted">(you)</span>}</p>
                      <p className="text-[12px] text-muted">{u.email}{!u.is_active && " · deactivated"}</p>
                    </td>
                    <td className="px-4 py-3">
                      <select value={u.role} disabled={self} onChange={(e) => update(u, { role: e.target.value as User["role"] })} className="rounded-lg px-2 py-1 text-sm ring-1 ring-line disabled:bg-soft">
                        <option value="editor">Editor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="hidden px-4 py-3 text-muted md:table-cell">{timeAgo(u.last_login_at)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex flex-wrap justify-end gap-2">
                        <Btn size="sm" onClick={() => {
                          const p = prompt(`New password for ${u.name} (10+ characters):`);
                          if (p) update(u, { password: p });
                        }}>Reset password</Btn>
                        {!self && <Btn size="sm" onClick={() => update(u, { is_active: !u.is_active })}>{u.is_active ? "Deactivate" : "Activate"}</Btn>}
                        {!self && <Btn size="sm" variant="danger" onClick={() => confirm(`Delete ${u.name}?`) && api(`users/${u.id}`, { method: "DELETE" }).then(load).catch((e) => toast("error", e.message))}>Delete</Btn>}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
