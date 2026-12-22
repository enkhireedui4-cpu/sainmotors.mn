"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function QueryNavigationSync() {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  useEffect(() => { window.dispatchEvent(new Event("sain:query-change")); }, [pathname, query]);
  return null;
}
