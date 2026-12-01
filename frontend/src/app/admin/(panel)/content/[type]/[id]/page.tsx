"use client";

import { useParams } from "next/navigation";
import DocEditor from "@/components/admin/DocEditor";
import { typeInfo } from "@/lib/cms/registry";

export default function EditDocument() {
  const { type, id } = useParams<{ type: string; id: string }>();
  return <DocEditor key={id} id={Number(id)} backHref={`/admin/content/${type}`} backLabel={typeInfo(type)?.label ?? type} />;
}
