import type { Metadata } from "next";
import Link from "next/link";
import ActionBar from "@/components/ActionBar";
import { LINE_URL } from "@/lib/links";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "台中過年三日班｜讀力閱讀",
  description: "台中過年三日閱讀思考班的時段、費用與報名方式。",
  openGraph: { images: ["/images/share-courses.jpg"] },
};

export default function TaichungPage() {
  return (
    <SiteShell active="/courses">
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
              <Link href="/courses" style={{ color: "#52638E" }}>
                回實體課程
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
                  台中過年三日班
                </h1>
                <p>過年期間的閱讀思考課，連續三天，每天 2 小時。3 人開班，最多 5 人。</p>
                <div id="signup" className="actions">
                  <a
                    href="https://aromatic-horn-b46.notion.site/5268b337728a82fdab6481f7b0e8d828"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button sky"
                  >
                    報名台中過年班
                  </a>
                  <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="button light">
                    先用 LINE 問老師
                  </a>
                </div>
              </div>
              <div style={{ borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/c-30.jpg"
                  alt="過年時，孩子們圍著老師一起閱讀"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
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
              時段與費用
            </h2>
            <p>
              <span
                style={{ display: "inline-flex", flexWrap: "wrap", gap: "4px 20px", marginRight: "12px" }}
              >
                <b style={{ color: "#C25700" }}>🧡 初級班（小一～小三）</b>
                <b style={{ color: "#0A66D6" }}>💙 進階班（小四～小六）</b>
              </span>
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
              <tbody>
                <tr>
                  <th
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      background: "#F6C9D5",
                    }}
                  >
                    日期
                  </th>
                  <th
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      background: "#F6C9D5",
                    }}
                  >
                    時段
                  </th>
                  <th
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      background: "#F6C9D5",
                    }}
                  >
                    班級
                  </th>
                  <th
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      background: "#F6C9D5",
                    }}
                  >
                    三日費用
                  </th>
                </tr>
                <tr>
                  <td
                    rowSpan={3}
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      textAlign: "center",
                      fontWeight: "700",
                      fontSize: "17px",
                      background: "#F3F8FF",
                    }}
                  >
                    2/1（一）
                    <br />～<br />
                    2/3（三）
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#C25700",
                    }}
                  >
                    10:00–12:00
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#C25700",
                    }}
                  >
                    <b>🧡 初級班</b>
                    <br />
                    <span
                      style={{
                        display: "inline-block",
                        background: "#52638E",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: "700",
                        lineHeight: "1.6",
                        padding: "0 9px",
                        borderRadius: "7px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      滿班
                    </span>
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#C25700",
                    }}
                  >
                    <b>$3,000</b>
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#0A66D6",
                    }}
                  >
                    14:00–16:00
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#0A66D6",
                    }}
                  >
                    <b>💙 進階班</b>
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#0A66D6",
                    }}
                  >
                    <b>$3,600</b>
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#C25700",
                    }}
                  >
                    18:00–20:00
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#C25700",
                    }}
                  >
                    <b>🧡 初級班</b>
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#C25700",
                    }}
                  >
                    <b>$3,000</b>
                  </td>
                </tr>
                <tr>
                  <td
                    rowSpan={2}
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      textAlign: "center",
                      fontWeight: "700",
                      fontSize: "17px",
                      background: "#F3F8FF",
                    }}
                  >
                    2/8（一）
                    <br />～<br />
                    2/10（三）
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#0A66D6",
                    }}
                  >
                    10:00–12:00
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#0A66D6",
                    }}
                  >
                    <b>💙 進階班</b>
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#0A66D6",
                    }}
                  >
                    <b>$3,600</b>
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#C25700",
                    }}
                  >
                    14:00–16:00
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#C25700",
                    }}
                  >
                    <b>🧡 初級班</b>
                    <br />
                    <span
                      style={{
                        display: "inline-block",
                        background: "#52638E",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: "700",
                        lineHeight: "1.6",
                        padding: "0 9px",
                        borderRadius: "7px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      滿班
                    </span>
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      color: "#C25700",
                    }}
                  >
                    <b>$3,000</b>
                  </td>
                </tr>
                <tr>
                  <td
                    rowSpan={1}
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      textAlign: "center",
                      fontWeight: "700",
                      fontSize: "17px",
                      background: "#F3F8FF",
                    }}
                  >
                    2/11（四）
                    <br />～<br />
                    2/13（六）
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#C25700",
                    }}
                  >
                    14:00–16:00
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#C25700",
                    }}
                  >
                    <b>🧡 初級班</b>
                    <br />
                    只收一、二年級
                  </td>
                  <td
                    style={{
                      border: "2px solid #B7CAE3",
                      padding: "12px 10px",
                      textAlign: "left",
                      verticalAlign: "middle",
                      borderTop: "3px solid #52638E",
                      color: "#C25700",
                    }}
                  >
                    <b>$3,000</b>
                  </td>
                </tr>
              </tbody>
            </table>
            <p>三個時段課程皆不同，可以報名多個時段。</p>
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
              課程內容
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <div>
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
                  訓練六大閱讀核心能力
                </h3>
                <p>課程使用古今中外的經典故事，訓練孩子的六大閱讀核心能力。</p>
                <ul
                  style={{
                    listStyle: "none",
                    margin: "0",
                    padding: "0",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <li
                    style={{
                      background: "#F7B2B2",
                      color: "#3A4768",
                      fontWeight: "700",
                      padding: "8px 18px",
                      borderRadius: "12px",
                    }}
                  >
                    重點擷取
                  </li>
                  <li
                    style={{
                      background: "#FACB98",
                      color: "#3A4768",
                      fontWeight: "700",
                      padding: "8px 18px",
                      borderRadius: "12px",
                    }}
                  >
                    深度理解
                  </li>
                  <li
                    style={{
                      background: "#FBE7A1",
                      color: "#3A4768",
                      fontWeight: "700",
                      padding: "8px 18px",
                      borderRadius: "12px",
                    }}
                  >
                    歸納整合
                  </li>
                  <li
                    style={{
                      background: "#BFE3C6",
                      color: "#3A4768",
                      fontWeight: "700",
                      padding: "8px 18px",
                      borderRadius: "12px",
                    }}
                  >
                    推斷預測
                  </li>
                  <li
                    style={{
                      background: "#A9CDF2",
                      color: "#3A4768",
                      fontWeight: "700",
                      padding: "8px 18px",
                      borderRadius: "12px",
                    }}
                  >
                    邏輯表達
                  </li>
                  <li
                    style={{
                      background: "#D0BCEB",
                      color: "#3A4768",
                      fontWeight: "700",
                      padding: "8px 18px",
                      borderRadius: "12px",
                    }}
                  >
                    批判思考
                  </li>
                </ul>
              </div>
              <div style={{ borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/c-31.jpg"
                  alt="男孩和女孩坐著書本飛過古今中外的故事世界"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
              </div>
            </div>
            <div style={{ height: "40px" }}></div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <div>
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
                  第一節課先做閱讀能力檢測
                </h3>
                <p>
                  透過精心設計的題目，在最短時間內全面評估孩子目前的閱讀能力狀態。讓家長與老師清楚掌握孩子相對弱勢的能力項目，並提供具體的加強方向與短期學習目標。
                </p>
              </div>
              <div style={{ borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/c-32.jpg"
                  alt="男孩認真地做閱讀能力檢測"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
              </div>
            </div>
            <figure style={{ margin: "20px 0 0" }}>
              <div style={{ overflowX: "auto", border: "2px solid #B7CAE3", borderRadius: "12px" }}>
                <img
                  src="/images/report.jpg"
                  alt="閱讀能力檢測報告範例：六大能力雷達圖、各題答對狀況、加強方向、短期目標與老師建議"
                  style={{ display: "block", width: "100%", minWidth: "760px" }}
                />
              </div>
              <figcaption style={{ marginTop: "8px" }}>
                閱讀能力檢測報告範例。用手機看時，可以左右滑動圖片。
              </figcaption>
            </figure>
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
              報名須知
            </h2>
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
              報名與繳費
            </h3>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>報名前先和老師確認是否還能報名。</li>
              <li>信任制免訂金，第一天下課後以現金繳費。</li>
            </ul>
            <h3
              style={{
                display: "table",
                margin: "32px 0 12px",
                fontSize: "20px",
                lineHeight: "1.5",
                padding: "4px 16px",
                borderRadius: "10px",
                background: "#F6C9D5",
              }}
            >
              上課方式
            </h3>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>教材由老師提供。</li>
              <li>不開放家長旁聽。</li>
            </ul>
            <h3
              style={{
                display: "table",
                margin: "32px 0 12px",
                fontSize: "20px",
                lineHeight: "1.5",
                padding: "4px 16px",
                borderRadius: "10px",
                background: "#F6C9D5",
              }}
            >
              請假規定
            </h3>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>請假不補課、不退費。</li>
              <li>臨時請假請於上課前 12 小時告知。</li>
            </ul>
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
              上課地點
            </h2>
            <p>台中市西區精誠七街 4 號 1 樓</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                target="_blank"
                rel="noopener"
                href="https://thehapp.com/space/428"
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
                看場地介紹
              </a>
              <a
                target="_blank"
                rel="noopener"
                href={
                  "https://www.google.com/maps/search/?api=1&query=%E5%8F%B0%E4%B8%AD%E5%B8%82%E8%A5%BF%E5%8D%80%E7%B2%BE%E8%AA%A0%E4%B8%83%E8%A1%974%E8%99%9F"
                }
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
                打開 Google 地圖
              </a>
            </div>
          </div>
        </section>
        <ActionBar
          watch={["signup"]}
          actions={[
            {
              href: "https://aromatic-horn-b46.notion.site/5268b337728a82fdab6481f7b0e8d828",
              label: "報名台中過年班",
            },
            { href: LINE_URL, label: "用 LINE 問老師", light: true },
          ]}
        />
      </main>
    </SiteShell>
  );
}
