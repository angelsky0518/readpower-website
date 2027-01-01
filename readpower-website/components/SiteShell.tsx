import Link from "next/link";

const menu = [
  ["/", "首頁"],
  ["/courses", "實體課程"],
  ["/handouts", "講義訂閱"],
];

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
        <nav aria-label="主選單" className="site-nav">
          {menu.map(([href, label]) => (
            <Link key={href} href={href} className={href === active ? "active" : undefined}>
              {label}
            </Link>
          ))}
          <Link href="/login" className="button light">
            家長登入看影片
          </Link>
        </nav>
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
      </footer>
    </>
  );
}
