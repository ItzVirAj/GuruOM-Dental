"use client";

import { useEffect, type ReactNode } from "react";

function countContactEvent(event: string) {
  void fetch(`/api/contact-metrics?event=${encodeURIComponent(event)}`, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}

export function ContactMetrics({ children }: { children: ReactNode }) {
  useEffect(() => {
    const timer = window.setTimeout(() => countContactEvent("directory_view"), 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div onClick={(event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-call-branch]");
      if (link?.dataset.callBranch) {
        countContactEvent(link.dataset.callBranch);
      }
    }}>
      {children}
    </div>
  );
}
