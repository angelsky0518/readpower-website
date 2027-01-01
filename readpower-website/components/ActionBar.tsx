"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Action = { href: string; label: string; light?: boolean };

/**
 * 固定在畫面底部的按鈕列。頁面上原本的按鈕（watch 列出的 id）看得到時會自動藏起來，
 * 所以畫面上同一時間只有一組報名按鈕。
 */
export default function ActionBar({ actions, watch }: { actions: Action[]; watch: string[] }) {
  const [show, setShow] = useState(false);
  const ids = watch.join(" ");

  useEffect(() => {
    const seen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
      setShow(seen.size === 0);
    });
    ids.split(" ").forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);

  return (
    <div className={show ? "action-bar show" : "action-bar"}>
      {actions.map(({ href, label, light }) => {
        const className = light ? "button light" : "button";
        return href.startsWith("http") ? (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {label}
          </a>
        ) : (
          <Link key={href} href={href} className={className}>
            {label}
          </Link>
        );
      })}
    </div>
  );
}
