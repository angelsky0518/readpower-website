import type { Metadata } from "next";
import Link from "next/link";
import ActionBar from "@/components/ActionBar";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "神經可塑性講義介紹｜讀力閱讀",
  description: "大腦的使用說明書：專為國小一到六年級設計的繁體中文閱讀教材。",
  openGraph: { images: ["/images/share-handouts.jpg"] },
};

const samples = [
  ["/images/sample-1.jpg", "注音故事，從福吉的煩惱開始"],
  ["/images/sample-2.jpg", "把不開心的想法，換個角度想"],
  ["/images/sample-3.jpg", "心情不好時，可以練習的方法"],
];

export default function PreorderPage() {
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
            <p style={{ marginTop: "0" }}>
              <Link href="/handouts" style={{ color: "#52638E" }}>
                回教材訂購
              </Link>
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <div>
                <p style={{ margin: "0 0 8px", fontWeight: "700" }}>教材訂購</p>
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
                  神經可塑性
                </h1>
                <p style={{ margin: "0", fontSize: "24px", fontWeight: "700" }}>大腦的使用說明書</p>
                <p style={{ fontSize: "18px" }}>
                  <b>教孩子遇到挫折時，怎麼調整自己。</b>
                </p>
                <p>繁體中文閱讀教材 × 跨領域知識 × 六大閱讀核心能力</p>
                <p>跟著小兔子福吉與白色貓頭鷹博士，一起探索大腦的祕密！</p>
                <p>
                  <b>請選擇寄送地區</b>
                </p>
                <div id="buy" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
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
                      台灣版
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
                        background: "#D4E6FC",
                        color: "#52638E",
                      }}
                    >
                      美國版
                    </Link>
                  </div>
                </div>
              </div>
              <div>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <figure style={{ margin: "0" }}>
                    <img
                      src="/images/beg-02.jpg"
                      alt="神經可塑性初級版講義封面"
                      style={{
                        display: "block",
                        width: "100%",
                        borderRadius: "16px",
                        border: "1px solid #B7CAE3",
                      }}
                    />
                    <figcaption
                      style={{ textAlign: "center", fontWeight: "700", color: "#C25700", marginTop: "6px" }}
                    >
                      🧡 初級版
                    </figcaption>
                  </figure>
                  <figure style={{ margin: "0" }}>
                    <img
                      src="/images/adv-01.jpg"
                      alt="神經可塑性進階版講義封面"
                      style={{
                        display: "block",
                        width: "100%",
                        borderRadius: "16px",
                        border: "1px solid #B7CAE3",
                      }}
                    />
                    <figcaption
                      style={{ textAlign: "center", fontWeight: "700", color: "#0A66D6", marginTop: "6px" }}
                    >
                      💙 進階版
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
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
              大人書，小孩讀
            </h2>
            <p>
              <b>讓孩子透過閱讀，看見真實世界的樣子。</b>
            </p>
            <details className="more">
              <summary>看老師怎麼挑書</summary>
              <p>
                我會從大人的書架上，挑選值得孩子閱讀的經典書籍，將深奧的知識轉化為孩子能理解的內容，陪著孩子一起閱讀、討論與思考。
              </p>
              <p>因為大人的書裡，裝著許多真實世界的問題，而這些問題，往往是課本裡沒有教的。</p>
              <p>我們不急著給孩子答案，而是透過閱讀，讓孩子學會提出問題、理解世界，並逐漸形成自己的觀點。</p>
            </details>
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
              為什麼要讓孩子認識神經可塑性？
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "start",
              }}
            >
              <div>
                <p>
                  曾經有孩子一來上我的閱讀課，就對我說：<b>「老師，我覺得我好爛。」</b>
                </p>
                <details className="more">
                  <summary>看老師為什麼設計這份講義</summary>
                  <p>
                    那時候我就在想，如果孩子能更早認識自己的大腦，知道自己的能力並不是固定不變的，是不是就能在面對困難時，少一點自我否定，多一點勇氣去嘗試？
                  </p>
                  <p>因此，我將自己非常喜歡的《神經可塑性》一書中的相關知識，轉化為適合孩子閱讀的教材。</p>
                  <p>
                    我認為，神經可塑性就像是一本「大腦的使用說明書」，越早讓孩子認識自己的大腦，就越有機會讓這些知識在未來的學習與生活中發揮價值。
                  </p>
                </details>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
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
                  您的孩子也遇過這些問題嗎？
                </h3>
                <ul style={{ margin: "0", paddingLeft: "20px" }}>
                  <li>明明下定決心，卻總是半途而廢。</li>
                  <li>遇到困難就想放棄，覺得自己做不到。</li>
                  <li>做錯事情時，容易責怪自己。</li>
                  <li>遇到挫折或不開心的事情，不知道如何調整情緒。</li>
                  <li>想養成好習慣，卻總是無法持續。</li>
                </ul>
              </div>
            </div>
            <p>
              透過這份閱讀教材，我希望帶領孩子認識自己的大腦，理解自己的情緒、想法與行為，並學習如何透過練習與調整，逐漸建立新的習慣。
            </p>
            <p>
              希望孩子學到的不只是知識，而是在遇到挫折、困難或負面情緒時，能夠更理解自己，並學習如何幫助自己。
            </p>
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
              孩子會學到什麼？
            </h2>
            <ul
              style={{
                listStyle: "none",
                margin: "0 0 24px",
                padding: "0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(max(150px,22%),1fr))",
                gap: "20px 16px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p02.jpg"
                  alt="福吉看著作業，又想去玩積木"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  為什麼明明下定決心，卻總是做不到？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p03.jpg"
                  alt="福吉睡著了，大腦正在充電"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  為什麼大腦就像手機一樣，需要好好充電？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p04.jpg"
                  alt="福吉抱著裝烏雲的瓶子，博士指著發光的快樂回憶"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  為什麼我們總是特別記得不開心的事情？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p05.jpg"
                  alt="福吉和貓頭鷹博士把打結的毛線整理好"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  如何重新整理想法，不再習慣性責怪自己？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p06.jpg"
                  alt="福吉和貓頭鷹博士在森林裡深呼吸"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  緊張、生氣、心情不好時，可以如何幫助自己？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p07.jpg"
                  alt="福吉走在發光的小路上"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  如何透過反覆練習，慢慢建立新的習慣？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p08.jpg"
                  alt="福吉替慢慢長大的胡蘿蔔澆水"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  如何看見自己的每一次進步？
                </b>
              </li>
              <li
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/p09.jpg"
                  alt="福吉和貓頭鷹博士在半山腰休息看風景"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <b style={{ padding: "12px 14px 16px", fontSize: "16px", lineHeight: "1.5" }}>
                  如何享受努力的過程，而不只是追求結果？
                </b>
              </li>
            </ul>
            <p>
              除了認識大腦的知識，也會透過六大閱讀能力的引導問題，讓孩子練習理解、思考、表達，並將學到的知識運用在日常生活中。
            </p>
            <p>
              <b>重點擷取｜深度理解｜歸納整合｜推斷預測｜邏輯表達｜批判思考</b>
            </p>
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
              先看看講義內頁
            </h2>
            <div className="samples">
              {samples.map(([image, text]) => (
                <figure key={image}>
                  <a href={image} target="_blank" rel="noopener noreferrer">
                    <img src={image} alt={`初級版內頁：${text}`} loading="lazy" />
                  </a>
                  <figcaption>{text}</figcaption>
                </figure>
              ))}
            </div>
            <p>以上是 🧡 初級版的內頁，點圖片可以放大。</p>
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
            <div id="compare"></div>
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
              初級版和進階版怎麼選？
            </h2>
            <p>本教材專為國小一至六年級的孩子設計，分為初級版與進階版。兩版售價相同。</p>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                tableLayout: "fixed",
                background: "#fff",
                fontSize: "17px",
              }}
            >
              <tbody>
                <tr>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      width: "24%",
                    }}
                  ></td>
                  <th
                    scope="col"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#FDE6CF",
                      color: "#C25700",
                      fontSize: "22px",
                    }}
                  >
                    🧡 初級版
                  </th>
                  <th
                    scope="col"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#0B3D91",
                      color: "#fff",
                      fontSize: "22px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        background: "#fff",
                        borderRadius: "99px",
                        width: "36px",
                        lineHeight: "36px",
                        fontSize: "18px",
                        marginRight: "8px",
                      }}
                    >
                      💙
                    </span>
                    進階版
                  </th>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#CDE8D2",
                      fontSize: "16px",
                    }}
                  >
                    適合年級
                  </th>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    國小一～三年級
                  </td>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    國小四～六年級
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#CDE8D2",
                      fontSize: "16px",
                    }}
                  >
                    注音
                  </th>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    全文有注音
                  </td>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    沒有注音
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#CDE8D2",
                      fontSize: "16px",
                    }}
                  >
                    文章
                  </th>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    生活化故事，搭配插圖
                  </td>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    長篇文章，知識更深
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#CDE8D2",
                      fontSize: "16px",
                    }}
                  >
                    怎麼讀
                  </th>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    親子一起讀
                  </td>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    孩子先自己讀，再和家長討論
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#CDE8D2",
                      fontSize: "16px",
                    }}
                  >
                    孩子練習
                  </th>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    抓重點、理解、開口說
                  </td>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    分析、查證、提出觀點
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "14px 10px",
                      textAlign: "center",
                      background: "#CDE8D2",
                      fontSize: "16px",
                    }}
                  >
                    家長角色
                  </th>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    陪讀，用提問引導
                  </td>
                  <td style={{ border: "2px solid #B7CAE3", padding: "14px 10px", textAlign: "center" }}>
                    陪孩子討論、找答案
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b>版本選擇小提醒：</b>
              以上年級為建議參考，家長也可以依照孩子目前的閱讀能力、理解程度及學習需求選擇適合的版本。
            </p>
            <div style={{ background: "#fff", borderRadius: "16px", padding: "8px 20px", marginTop: "24px" }}>
              <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                <summary style={{ fontWeight: "700", cursor: "pointer" }}>🧡 想看初級版的完整介紹</summary>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    閱讀方式
                  </h4>
                  <p>
                    <b>親子引導式閱讀：從陪伴閱讀，走向獨立閱讀。</b>
                  </p>
                  <p>
                    低年級是建立閱讀理解、思考及表達能力的重要階段，因此我希望透過故事、插圖及親子互動，幫助孩子理解較抽象的知識。
                  </p>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    教材特色
                  </h4>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>全文附注音，降低繁體中文閱讀門檻。</li>
                    <li>透過故事、情境式插圖及生活化情境認識大腦，建立閱讀興趣。</li>
                    <li>將抽象的科學概念轉化為孩子容易理解的內容。</li>
                    <li>搭配趣味小活動，加深孩子對文章內容的理解。</li>
                    <li>透過六大閱讀能力引導問題，練習理解、思考與表達。</li>
                    <li>搭配生活應用問題，引導孩子把大腦知識用在日常生活中。</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    孩子的學習目標
                  </h4>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>擷取文章重點。</li>
                    <li>理解文章內容與知識。</li>
                    <li>練習開口表達自己的想法。</li>
                    <li>將閱讀獲得的知識運用在生活中。</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    家長如何陪伴孩子學習
                  </h4>
                  <p>
                    以親子陪讀為主，鼓勵家長陪伴孩子閱讀、提問與討論。搭配家長陪讀提問指南，讓孩子練習用自己的話說出文章內容、表達感受，並連結自己的生活經驗。
                  </p>
                  <p>
                    這個階段，我們不急著要求孩子回答得多麼完整，而是希望孩子願意開口、願意思考，慢慢建立閱讀理解與表達的能力。
                  </p>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    家長會學到什麼
                  </h4>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>如何有效陪伴孩子閱讀。</li>
                    <li>如何透過提問幫助孩子理解文章。</li>
                    <li>如何引導孩子思考，而不是直接告訴孩子答案。</li>
                    <li>如何鼓勵孩子清楚表達自己的想法。</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    五步驟學習流程
                  </h4>
                  <ol style={{ margin: "0", paddingLeft: "22px" }}>
                    <li>家長觀看老師的教材使用教學影片。</li>
                    <li>搭配紙本教材進行親子共讀。</li>
                    <li>運用提問指南引導孩子思考。</li>
                    <li>完成閱讀理解與思考練習。</li>
                    <li>將學到的知識運用在生活中。</li>
                  </ol>
                </div>
              </details>
              <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                <summary style={{ fontWeight: "700", cursor: "pointer" }}>💙 想看進階版的完整介紹</summary>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    閱讀方式
                  </h4>
                  <p>
                    <b>自主探究式閱讀：從獨立閱讀，走向自主學習。</b>
                  </p>
                  <p>
                    中高年級的孩子逐漸具備獨立閱讀的能力，我希望他們不只是讀懂文章，更能透過閱讀發現自己感興趣的問題，主動探索更多知識。
                  </p>
                  <p>
                    我自己在實體課堂上，通常會先讓孩子自行閱讀文章，再搭配延伸資料，引發孩子的好奇心，和他們一起討論、提出問題及查找資料。有時候孩子想知道的知識，甚至比我原本準備的內容還要多！這正是我希望培養的學習能力。
                  </p>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    教材特色
                  </h4>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>全文不附注音，增加自主閱讀的挑戰。</li>
                    <li>增加文章篇幅、知識深度及詞彙難度。</li>
                    <li>加入更多科學概念、生活案例與延伸知識。</li>
                    <li>練習從長篇文章中擷取重點、歸納與整合資訊。</li>
                    <li>透過多層次的問題，練習分析、推論與批判思考。</li>
                    <li>引導孩子建立自己的觀點，並有邏輯地表達想法。</li>
                    <li>思考如何將閱讀中學到的知識運用在真實生活中。</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    孩子的學習目標
                  </h4>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>深化閱讀理解與獨立思考能力。</li>
                    <li>培養自主學習的習慣。</li>
                    <li>保持對世界的好奇心。</li>
                    <li>主動發現問題、提出問題。</li>
                    <li>練習查找、查證與整合資料。</li>
                    <li>形成並清楚表達自己的觀點。</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    家長如何陪伴孩子學習
                  </h4>
                  <p>
                    鼓勵孩子先自主閱讀、獨立思考，再透過家長陪讀提問指南進行深度討論。家長不需要急著告訴孩子正確答案，而是透過追問，引導孩子回到文章尋找依據、說明自己的理由，並思考不同的觀點。
                  </p>
                  <p>希望孩子不只是「讀懂文章」，更能夠從閱讀中學會分析、判斷與獨立思考。</p>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    家長會學到什麼
                  </h4>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>如何引發孩子對知識的好奇心。</li>
                    <li>如何引導孩子進行更深入的思考。</li>
                    <li>如何陪伴孩子查找資料、探索答案。</li>
                    <li>如何從閱讀引導者，轉變為孩子的知識探索夥伴。</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <h4
                    style={{
                      display: "table",
                      margin: "0 0 8px",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "4px 16px",
                      borderRadius: "10px",
                      background: "#CDE8D2",
                    }}
                  >
                    五步驟學習流程
                  </h4>
                  <ol style={{ margin: "0", paddingLeft: "22px" }}>
                    <li>家長觀看老師的教材使用教學影片。</li>
                    <li>孩子自行閱讀文章，找出重點與疑問。</li>
                    <li>透過提問及延伸內容，引發孩子的好奇心。</li>
                    <li>親子共同討論、查找及查證資料。</li>
                    <li>整合所學知識，形成自己的觀點。</li>
                  </ol>
                </div>
              </details>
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
              一組教材包含四大內容
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
                gap: "24px",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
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
                  1. 實體閱讀教材
                </h3>
                <p style={{ margin: 0 }}>紙本閱讀講義，有故事插圖和六大閱讀能力練習。</p>
                <details className="more">
                  <summary>看詳細內容</summary>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>學生專用紙本閱讀講義。</li>
                    <li>精緻故事插圖及生活化情境。</li>
                    <li>🧡 初級版附注音，💙 進階版不附注音。</li>
                    <li>依照不同學習階段設計的六大閱讀能力引導問題與練習。</li>
                  </ul>
                </details>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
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
                  2. 家長閱讀引導與提問指南
                </h3>
                <p style={{ margin: 0 }}>問題、參考回答和延伸討論方向，不用自己備課。</p>
                <details className="more">
                  <summary>看詳細內容</summary>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>提供文章相關問題與參考回答。</li>
                    <li>提供延伸提問與討論方向。</li>
                    <li>協助家長引導孩子理解、思考及表達。</li>
                    <li>依照初級與進階版本，提供不同的閱讀引導方式。</li>
                  </ul>
                  <p>即使家長沒有教學經驗，也可以參考指南，在家陪伴孩子進行閱讀討論。</p>
                </details>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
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
                  3. Reese 老師全文朗讀影片
                </h3>
                <p style={{ margin: 0 }}>孩子可以一邊聽，一邊讀紙本教材。</p>
                <details className="more">
                  <summary>看詳細內容</summary>
                  <p>
                    由 Reese
                    老師親自朗讀整篇文章。孩子可以一邊聆聽、一邊閱讀紙本教材，減少文字閱讀帶來的阻礙，也能依照自己的需求使用影片。
                  </p>
                  <p>特別適合正在建立繁體中文閱讀能力、對部分中文詞彙較不熟悉，或需要聽讀輔助的孩子。</p>
                </details>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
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
                  4. 家長教材使用教學影片
                </h3>
                <p style={{ margin: 0 }}>老師親自示範怎麼使用教材、怎麼引導孩子。</p>
                <details className="more">
                  <summary>看詳細內容</summary>
                  <p>由 Reese 老師親自示範如何使用教材，以及如何依照孩子的學習階段進行引導。</p>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>如何安排孩子的閱讀學習。</li>
                    <li>如何使用家長陪讀提問指南。</li>
                    <li>如何透過提問引導孩子理解文章。</li>
                    <li>如何引導孩子思考，而不是直接告訴孩子答案。</li>
                    <li>如何幫助孩子清楚表達自己的想法。</li>
                  </ul>
                  <p>
                    🧡 初級版著重於親子陪讀、閱讀理解、提問及表達。
                    <br />
                    💙 進階版著重於自主閱讀、引發好奇心、深度討論與探究學習。
                  </p>
                </details>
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
              不知道如何引導孩子，怎麼辦？
            </h2>
            <p>
              我知道許多家長非常重視孩子的閱讀教育，卻不一定知道該如何提問，或如何帶領孩子進行更深入的思考。
            </p>
            <p>
              因此，我希望提供給大家的不只是一份閱讀講義，而是一套包含紙本教材、家長引導指南與教學影片的閱讀教育方案。
            </p>
            <details className="more">
              <summary>看更多引導方式</summary>
              <p>
                我的教學影片並不是單純讓孩子坐在螢幕前聽老師講課，而是希望透過家長教學影片，將我在實體課堂中的閱讀引導方法分享給家長。
              </p>
              <p>
                家長不需要自己從頭備課，也不需要知道所有問題的答案，而是可以跟著我提供的方法，陪伴孩子一起閱讀、討論與探索。
              </p>
              <p>我希望這套教材教育的不只是孩子，也能讓家長學會一套可以長期運用的閱讀引導方法。</p>
            </details>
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <div>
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
                  購買講義後，登入看影片
                </h2>
                <p>
                  老師預錄的兩支影片，是搭配這份講義使用的，
                  <b>已包含在講義售價內，不需要另外購買，也不單獨販售。</b>
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "6px",
                    padding: "14px 0",
                    borderBottom: "1px solid #B7CAE3",
                  }}
                >
                  <div style={{ flex: "none" }}>
                    <b
                      style={{
                        display: "inline-block",
                        width: "36px",
                        height: "36px",
                        lineHeight: "36px",
                        textAlign: "center",
                        borderRadius: "10px",
                        background: "#CDE8D2",
                        marginRight: "10px",
                      }}
                    >
                      1
                    </b>
                  </div>
                  <div>
                    <b>購買講義</b>
                    <br />
                    台灣版或美國版都包含影片。
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "6px",
                    padding: "14px 0",
                    borderBottom: "1px solid #B7CAE3",
                  }}
                >
                  <div style={{ flex: "none" }}>
                    <b
                      style={{
                        display: "inline-block",
                        width: "36px",
                        height: "36px",
                        lineHeight: "36px",
                        textAlign: "center",
                        borderRadius: "10px",
                        background: "#CDE8D2",
                        marginRight: "10px",
                      }}
                    >
                      2
                    </b>
                  </div>
                  <div>
                    <b>老師開通帳號</b>
                    <br />
                    老師確認訂單後，提供帳號與密碼。
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "6px",
                    padding: "14px 0",
                    borderBottom: "1px solid #B7CAE3",
                  }}
                >
                  <div style={{ flex: "none" }}>
                    <b
                      style={{
                        display: "inline-block",
                        width: "36px",
                        height: "36px",
                        lineHeight: "36px",
                        textAlign: "center",
                        borderRadius: "10px",
                        background: "#CDE8D2",
                        marginRight: "10px",
                      }}
                    >
                      3
                    </b>
                  </div>
                  <div>
                    <b>家長登入看影片</b>
                    <br />
                    影片為預先錄製，可以依照家庭作息自由安排，不受時差限制。
                  </div>
                </div>
                <p>
                  觀看期限：<b>不限時間，隨時都能看</b>
                </p>
                <Link
                  href="/login"
                  style={{
                    display: "inline-block",
                    textDecoration: "none",
                    border: "1.5px solid #52638E",
                    borderRadius: "99px",
                    padding: "12px 32px",
                    fontWeight: "700",
                    letterSpacing: ".04em",
                    whiteSpace: "nowrap",
                    background: "#52638E",
                    color: "#fff",
                  }}
                >
                  已購買，登入看影片
                </Link>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  width: "100%",
                  maxWidth: "400px",
                  margin: "0 auto",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    boxSizing: "border-box",
                    width: "100%",
                    height: "100%",
                    aspectRatio: "9/16",
                    borderRadius: "16px",
                    overflow: "hidden",
                    background: "#52638E",
                    textAlign: "center",
                  }}
                >
                  <img
                    src="/images/p10.jpg"
                    alt=""
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "7%",
                      left: "7%",
                      right: "7%",
                      boxSizing: "border-box",
                      background: "#fff",
                      borderRadius: "10px",
                      padding: "8px 4px",
                      color: "#52638E",
                      fontWeight: "700",
                      fontSize: "16px",
                      lineHeight: "1.35",
                      wordBreak: "keep-all",
                    }}
                  >
                    家長教材使用
                    <wbr />
                    教學影片
                  </div>
                </div>
                <div
                  style={{
                    position: "relative",
                    boxSizing: "border-box",
                    width: "100%",
                    height: "100%",
                    aspectRatio: "9/16",
                    borderRadius: "16px",
                    overflow: "hidden",
                    background: "#52638E",
                    textAlign: "center",
                  }}
                >
                  <img
                    src="/images/p11.jpg"
                    alt=""
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "7%",
                      left: "7%",
                      right: "7%",
                      boxSizing: "border-box",
                      background: "#fff",
                      borderRadius: "10px",
                      padding: "8px 4px",
                      color: "#52638E",
                      fontWeight: "700",
                      fontSize: "16px",
                      lineHeight: "1.35",
                      wordBreak: "keep-all",
                    }}
                  >
                    Reese 老師
                    <wbr />
                    全文朗讀影片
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
              使用及授權說明
            </h2>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>本教材、家長陪讀提問指南及教學影片，僅供購買家庭個人及非商業使用。</li>
              <li>
                未經授權，不得擅自複製、掃描、重製、轉售、轉傳、錄製、公開分享，或用於營利教學及其他商業用途。
              </li>
              <li>請勿將影片觀看連結或帳號分享給其他家庭。</li>
              <li>購買教材不代表取得教材著作權或商業使用授權。</li>
            </ul>
            <p>感謝每一位家長尊重原創教材，也謝謝您支持讀力閱讀持續為孩子們設計更多優質的閱讀內容。</p>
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
            <div>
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
                關於讀力閱讀
              </h2>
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
              準備好一起讀了嗎？
            </h2>
            <div id="buy-again" className="actions">
              <Link href="/preorder" className="button">
                台灣版預購
              </Link>
              <Link href="/handouts/us" className="button sky">
                美國版訂購
              </Link>
            </div>
          </div>
        </section>
        <ActionBar
          watch={["buy", "buy-again"]}
          actions={[
            { href: "/preorder", label: "台灣版預購" },
            { href: "/handouts/us", label: "美國版訂購", light: true },
          ]}
        />
      </main>
    </SiteShell>
  );
}
