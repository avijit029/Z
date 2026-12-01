"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import DocEditor from "@/components/admin/DocEditor";
import { Empty, Spinner } from "@/components/admin/ui";
import { api, type DocSummary } from "@/lib/cms/client";
import { singletonInfo } from "@/lib/cms/registry";

/** Pages and settings are single documents (type "singleton"); find this one's id and open the editor. */
export default function EditPage() {
  const { slug } = useParams<{ slug: string }>();
  const [id, setId] = useState<number | null | undefined>(undefined);
  useEffect(() => {
    setId(undefined);
    api<DocSummary[]>("documents?type=singleton")
      .then((list) => setId(list.find((d) => d.slug === slug)?.id ?? null))
      .catch(() => setId(null));
  }, [slug]);
  if (id === undefined) return <Spinner />;
  if (id === null) return <Empty title="This page isn't in the CMS yet" text="Run the seed command on the backend to import the website's content." />;
  return <DocEditor key={id} id={id} backHref="/admin" backLabel={`Dashboard · ${singletonInfo(slug)?.label ?? slug}`} />;
}
