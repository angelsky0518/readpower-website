import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "教材訂購｜讀力閱讀",
  description: "讓家長在家也能引導孩子閱讀的講義，現在可以訂購神經可塑性。",
  openGraph: { images: ["/images/share-handouts.jpg"] },
};

export default function HandoutsPage() {
  return (
    <SiteShell active="/handouts">
      <main>
        <section style={{ background: "#fff" }}>
          <div
            style={{
              boxSizing: "border-box",
              width: "100%",
              maxWidth: "960px",
              margin: "0 auto",
              padding: "56px 20px",
            }}
          >
            <h1
              style={{
                display: "table",
                margin: "0 0 20px",
                fontSize: "36px",
                lineHeight: "1.5",
                padding: "8px 24px",
                borderRadius: "14px",
                background: "#FBE7A1",
              }}
            >
              教材訂購
            </h1>
            <p style={{ fontSize: "18px" }}>
              把實體課程用過的講義，加上 Reese 老師的親身體驗和上課常遇到的問題，
              <b>讓家長知道在家裡怎麼引導孩子</b>。
            </p>
          </div>
        </section>
        <section style={{ background: "#D4E6FC" }}>
          <div
            style={{
              boxSizing: "border-box",
              width: "100%",
              maxWidth: "960px",
              margin: "0 auto",
              padding: "56px 20px",
            }}
          >
            <h2
              style={{
                display: "table",
                margin: "0 0 24px",
                fontSize: "28px",
                lineHeight: "1.5",
                padding: "8px 24px",
                borderRadius: "14px",
                background: "#FBE7A1",
              }}
            >
              現在可以訂購
            </h2>
            <div
              style={{
                background: "#fff",
                border: "2px solid #D4E6FC",
                borderRadius: "24px",
                padding: "24px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <img
                src="/images/beg-02.jpg"
                alt="神經可塑性講義封面"
                style={{ display: "block", width: "100%", borderRadius: "16px", border: "1px solid #B7CAE3" }}
              />
              <div>
                <b
                  style={{
                    display: "inline-block",
                    background: "#F7B06A",
                    color: "#3A4768",
                    padding: "2px 14px",
                    borderRadius: "99px",
                    fontSize: "14px",
                  }}
                >
                  開放訂購
                </b>
                <h3
                  style={{
                    display: "table",
                    margin: "12px 0",
                    fontSize: "26px",
                    lineHeight: "1.5",
                    padding: "4px 16px",
                    borderRadius: "10px",
                    background: "#F6C9D5",
                  }}
                >
                  神經可塑性
                </h3>
                <p style={{ margin: "0 0 8px", fontSize: "18px", fontWeight: "700" }}>大腦的使用說明書</p>
                <p style={{ margin: "0 0 8px" }}>
                  <span style={{ marginRight: "16px" }}>
                    <b style={{ color: "#C25700" }}>🧡 初級版</b>
                  </span>
                  <b style={{ color: "#0A66D6" }}>💙 進階版</b>
                </p>
                <p style={{ margin: "0 0 20px" }}>
                  <Link href="/handouts/neuroplasticity" style={{ color: "#52638E", fontWeight: "700" }}>
                    看神經可塑性講義介紹
                  </Link>
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div
                    style={{
                      background: "#fff",
                      border: "2px solid #D4E6FC",
                      borderRadius: "24px",
                      padding: "24px 12px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <svg
                      width="72"
                      height="48"
                      viewBox="0 0 60 40"
                      role="img"
                      aria-label="中華民國國旗"
                      style={{ border: "1px solid #B7CAE3" }}
                    >
                      <rect width="60" height="40" fill="#FE0000" />
                      <rect width="30" height="20" fill="#000095" />
                      <g fill="#fff">
                        <path d="M15 3.2 16 7h-2z" transform="rotate(0 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(30 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(60 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(90 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(120 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(150 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(180 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(210 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(240 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(270 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(300 15 10)" />
                        <path d="M15 3.2 16 7h-2z" transform="rotate(330 15 10)" />
                        <circle cx="15" cy="10" r="4" />
                      </g>
                    </svg>
                    <div style={{ fontSize: "22px", fontWeight: "700" }}>台灣版</div>
                    <div style={{ flex: "1", marginBottom: "12px" }}>
                      <b style={{ fontSize: "24px" }}>NT$599</b>
                      <br />
                      免運費
                    </div>
                    <Link
                      href="/preorder"
                      style={{
                        display: "inline-block",
                        textDecoration: "none",
                        border: "1.5px solid #52638E",
                        borderRadius: "99px",
                        padding: "12px 18px",
                        fontWeight: "700",
                        letterSpacing: ".04em",
                        whiteSpace: "nowrap",
                        background: "#52638E",
                        color: "#fff",
                      }}
                    >
                      台灣版訂購
                    </Link>
                  </div>
                  <div
                    style={{
                      background: "#fff",
                      border: "2px solid #D4E6FC",
                      borderRadius: "24px",
                      padding: "24px 12px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <svg
                      width="72"
                      height="48"
                      viewBox="0 0 60 39"
                      role="img"
                      aria-label="美國國旗"
                      style={{ border: "1px solid #B7CAE3" }}
                    >
                      <rect width="60" height="39" fill="#fff" />
                      <rect y="0" width="60" height="3" fill="#B22234" />
                      <rect y="6" width="60" height="3" fill="#B22234" />
                      <rect y="12" width="60" height="3" fill="#B22234" />
                      <rect y="18" width="60" height="3" fill="#B22234" />
                      <rect y="24" width="60" height="3" fill="#B22234" />
                      <rect y="30" width="60" height="3" fill="#B22234" />
                      <rect y="36" width="60" height="3" fill="#B22234" />
                      <rect width="30" height="21" fill="#3C3B6E" />
                      <g fill="#fff">
                        <circle cx="3" cy="3" r="1" />
                        <circle cx="7" cy="3" r="1" />
                        <circle cx="11" cy="3" r="1" />
                        <circle cx="15" cy="3" r="1" />
                        <circle cx="19" cy="3" r="1" />
                        <circle cx="23" cy="3" r="1" />
                        <circle cx="27" cy="3" r="1" />
                        <circle cx="3" cy="7" r="1" />
                        <circle cx="7" cy="7" r="1" />
                        <circle cx="11" cy="7" r="1" />
                        <circle cx="15" cy="7" r="1" />
                        <circle cx="19" cy="7" r="1" />
                        <circle cx="23" cy="7" r="1" />
                        <circle cx="27" cy="7" r="1" />
                        <circle cx="3" cy="11" r="1" />
                        <circle cx="7" cy="11" r="1" />
                        <circle cx="11" cy="11" r="1" />
                        <circle cx="15" cy="11" r="1" />
                        <circle cx="19" cy="11" r="1" />
                        <circle cx="23" cy="11" r="1" />
                        <circle cx="27" cy="11" r="1" />
                        <circle cx="3" cy="15" r="1" />
                        <circle cx="7" cy="15" r="1" />
                        <circle cx="11" cy="15" r="1" />
                        <circle cx="15" cy="15" r="1" />
                        <circle cx="19" cy="15" r="1" />
                        <circle cx="23" cy="15" r="1" />
                        <circle cx="27" cy="15" r="1" />
                        <circle cx="3" cy="19" r="1" />
                        <circle cx="7" cy="19" r="1" />
                        <circle cx="11" cy="19" r="1" />
                        <circle cx="15" cy="19" r="1" />
                        <circle cx="19" cy="19" r="1" />
                        <circle cx="23" cy="19" r="1" />
                        <circle cx="27" cy="19" r="1" />
                      </g>
                    </svg>
                    <div style={{ fontSize: "22px", fontWeight: "700" }}>美國版</div>
                    <div style={{ flex: "1", marginBottom: "12px" }}>
                      <b style={{ fontSize: "24px" }}>US$49</b>
                      <br />
                      境內免運費
                    </div>
                    <Link
                      href="/handouts/us"
                      style={{
                        display: "inline-block",
                        textDecoration: "none",
                        border: "1.5px solid #52638E",
                        borderRadius: "99px",
                        padding: "12px 18px",
                        fontWeight: "700",
                        letterSpacing: ".04em",
                        whiteSpace: "nowrap",
                        background: "#52638E",
                        color: "#fff",
                      }}
                    >
                      美國版訂購
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#fff" }}>
          <div
            style={{
              boxSizing: "border-box",
              width: "100%",
              maxWidth: "960px",
              margin: "0 auto",
              padding: "56px 20px",
            }}
          >
            <h2
              style={{
                display: "table",
                margin: "0 0 24px",
                fontSize: "28px",
                lineHeight: "1.5",
                padding: "8px 24px",
                borderRadius: "14px",
                background: "#FBE7A1",
              }}
            >
              其他主題正在準備中
            </h2>
            <p>神經可塑性是其中一份講義。之後會有更多主題，也會開放月訂閱和年訂閱。</p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <div style={{ borderRadius: "20px", overflow: "hidden" }}>
                <img
                  src="/images/home-16.jpg"
                  alt="福吉和貓頭鷹博士正在準備新的講義"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
              </div>
              <div style={{ display: "grid", gap: "16px" }}>
                <div
                  style={{
                    background: "#fff",
                    border: "2px solid #D4E6FC",
                    borderRadius: "24px",
                    padding: "24px",
                    borderStyle: "dashed",
                    borderColor: "#B7CAE3",
                  }}
                >
                  <h3
                    style={{
                      display: "table",
                      margin: "0 0 12px",
                      fontSize: "20px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#F6C9D5",
                    }}
                  >
                    月訂閱
                  </h3>
                  <p style={{ margin: "0 0 12px" }}>想先試試看的家庭。</p>
                  <b
                    style={{
                      display: "inline-block",
                      background: "#D4E6FC",
                      padding: "2px 14px",
                      borderRadius: "99px",
                      fontSize: "14px",
                    }}
                  >
                    準備中
                  </b>
                </div>
                <div
                  style={{
                    background: "#fff",
                    border: "2px solid #D4E6FC",
                    borderRadius: "24px",
                    padding: "24px",
                    borderStyle: "dashed",
                    borderColor: "#B7CAE3",
                  }}
                >
                  <h3
                    style={{
                      display: "table",
                      margin: "0 0 12px",
                      fontSize: "20px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#F6C9D5",
                    }}
                  >
                    年訂閱
                  </h3>
                  <p style={{ margin: "0 0 12px" }}>想讓孩子長期閱讀的家庭。</p>
                  <b
                    style={{
                      display: "inline-block",
                      background: "#D4E6FC",
                      padding: "2px 14px",
                      borderRadius: "99px",
                      fontSize: "14px",
                    }}
                  >
                    準備中
                  </b>
                </div>
              </div>
            </div>
            <p style={{ margin: "24px 0 12px" }}>想知道什麼時候開放，可以先用 LINE 問老師。</p>
            <a
              href="https://line.me/R/ti/p/@133exwni"
              target="_blank"
              rel="noopener"
              style={{
                display: "inline-block",
                textDecoration: "none",
                border: "1.5px solid #52638E",
                borderRadius: "99px",
                padding: "12px 32px",
                fontWeight: "700",
                letterSpacing: ".04em",
                whiteSpace: "nowrap",
                background: "#fff",
                color: "#52638E",
              }}
            >
              用 LINE 詢問老師
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
