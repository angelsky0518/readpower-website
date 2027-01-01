"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const menu = [
  ["/", "首頁"],
  ["/courses", "實體課程"],
  ["/handouts", "教材訂購"],
  ["/login", "家長登入看影片"],
  ["/faq", "常見問題"],
  ["/contact", "聯繫資訊"],
  ["/locations", "上課地點"],
];

/** 電腦版直接列出選單；手機版按「選單」才展開。 */
export default function SiteNav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "關閉" : "選單"}
      </button>
      <nav id="site-menu" aria-label="主選單" className={open ? "site-nav open" : "site-nav"}>
        {menu.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={href === active ? "active" : undefined}
            aria-current={href === pathname ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
