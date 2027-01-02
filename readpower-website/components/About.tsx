import { IG_URL } from "@/lib/links";
/** 「關於讀力閱讀」。放在哪一頁都會帶上課照片，和首頁同一張。 */
/** us：頁面也有美國家長看時，加上 IG 聯絡方式。 */
export default function About({ us = false }: { us?: boolean }) {
  return (
    <section className="about">
      <div className="about-inner">
        <img src="/images/teacher.jpg" alt="Reese 老師在教室和學生上課" loading="lazy" />
        <div>
          <h2 className="title">關於讀力閱讀</h2>
          <p>
            嗨！我是 Reese，讀力閱讀的創辦人。AI 時代的孩子，最需要的不再只是記憶力，而是思考力。
            <br />
            我相信，透過閱讀，能讓孩子成為獨立思考、勇於挑戰、不怕失敗的冒險家。
          </p>
          <details className="more">
            <summary>看更多</summary>
            <p>讓孩子知道，大腦不是一成不變的。只要願意練習、願意嘗試，每個人都有機會慢慢成長。</p>
            <p>我也希望透過讀力閱讀，陪伴每一個孩子從學會閱讀、透過閱讀學習，到最後學會如何自主學習。</p>
          </details>
          <p>
            <b style={{ fontSize: "20px" }}>希望孩子不只透過閱讀認識世界，也能透過閱讀，更認識自己。</b>
          </p>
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
          {us && (
            <p>
              美國的家長，也可以用{" "}
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#52638E" }}>
                Instagram 私訊
              </a>
              問老師。
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
