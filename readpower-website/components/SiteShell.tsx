import Link from "next/link";
import SiteNav from "@/components/SiteNav";

/** 每一頁共用的頁首、選單和頁尾。active 是目前所在的選單項目。 */
export default function SiteShell({ active, children }: { active?: string; children: React.ReactNode }) {
  return (
    <>
      <header className="site-header">
        <Link href="/" className="site-brand">
          <img src="/images/logo.png" alt="" />
          <span>
            讀力閱讀<span className="nowrap">｜國小閱讀素養</span>
          </span>
        </Link>
        <SiteNav active={active} />
      </header>
      {children}
      <footer className="site-footer">
        讀力閱讀 幫孩子建立「終身學習的閱讀習慣」
        <br />
        閱讀課只是開始，不是結束。
        <br />
        <a href="https://line.me/R/ti/p/@133exwni" target="_blank" rel="noopener noreferrer">
          官方 LINE
        </a>
        {" ｜ "}
        <a href="https://www.instagram.com/readpoweredu" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        {" ｜ "}
        <a href="https://www.threads.com/@readpoweredu" target="_blank" rel="noopener noreferrer">
          Threads
        </a>
        {" ｜ "}
        <a href="mailto:readpower.edu@gmail.com">readpower.edu@gmail.com</a>
        <br />
        <Link href="/policy">退換貨與個資說明</Link>
      </footer>
    </>
  );
}
