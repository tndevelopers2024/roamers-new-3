"use client";

import { useEffect } from "react";

/**
 * Stops every link that would leave this page: other pages, WhatsApp, phone, email, downloads.
 * Jumps within the page still work. Remove <StayOnPage /> to switch links back on.
 */
export function StayOnPage() {
  useEffect(() => {
    const block = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const inPage = link.hash && link.origin === location.origin && link.pathname === location.pathname;
      if (!inPage) e.preventDefault();
    };
    document.addEventListener("click", block, true);
    document.addEventListener("auxclick", block, true); // middle click
    return () => {
      document.removeEventListener("click", block, true);
      document.removeEventListener("auxclick", block, true);
    };
  }, []);
  return null;
}
