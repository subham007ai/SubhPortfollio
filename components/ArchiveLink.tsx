"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function ArchiveLink({ category }: { category: string }) {
  const from = useSearchParams().get("from") === category;
  return <Link className="text-action" href={from ? "/work?type=" + encodeURIComponent(category) : "/work"}>
    <ArrowLeft size={16} />{from ? category : "All work"}
  </Link>;
}
