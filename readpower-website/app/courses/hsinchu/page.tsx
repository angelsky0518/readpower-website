import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "新竹正式課程｜讀力閱讀",
  description: "新竹小班制閱讀思考課的課表、費用、報名流程與上課地點。",
};

export default function HsinchuPage() {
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
                  新竹正式課程
                </h1>
                <p>用古今中外的經典故事培養閱讀素養。小班制，每個時段 1 人即開班，最多 4 人。</p>
                <a
                  target="_blank"
                  rel="noopener"
                  href="https://aromatic-horn-b46.notion.site/36f8b337728a8020bfb5cbc1a0810f79?pvs=105"
                  style={{
                    display: "inline-block",
                    textDecoration: "none",
                    border: "1.5px solid #52638E",
                    borderRadius: "99px",
                    padding: "12px 32px",
                    fontWeight: "700",
                    letterSpacing: ".08em",
                    background: "#52638E",
                    color: "#fff",
                  }}
                >
                  報名新竹正式課程
                </a>
              </div>
              <div style={{ borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/c-19.jpg"
                  alt="男孩和女孩開心地走進教室"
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
              課表
            </h2>
            <p>
              <span
                style={{ display: "inline-flex", flexWrap: "wrap", gap: "4px 20px", marginRight: "12px" }}
              >
                <b style={{ color: "#C25700" }}>🧡 初級班（小一～小三）</b>
                <b style={{ color: "#0A66D6" }}>💙 進階班（小四～小六）</b>
              </span>
            </p>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                <tbody>
                  <tr>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      星期
                    </th>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      早上
                    </th>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      下午
                    </th>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      晚上
                    </th>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      一
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      二
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 18:30–20:00 "}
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
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      三
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 13:30–15:00 "}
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
                      </span>
                      <br />
                      <span style={{ color: "#0A66D6" }}>
                        <b>💙 進階</b>
                        {" 15:30–17:00"}
                      </span>
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#0A66D6" }}>
                        <b>💙 進階</b>
                        {" 18:30–20:00"}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      四
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 13:30–15:00"}
                      </span>
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      五
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 13:30–15:00"}
                      </span>
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 18:40–20:10 "}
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
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      六
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#0A66D6" }}>
                        <b>💙 進階</b>
                        {" 8:15–9:45 "}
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
                      </span>
                      <br />
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 10:00–11:30 "}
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
                      </span>
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 13:00–14:30 "}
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
                      </span>
                      <br />
                      <span style={{ color: "#0A66D6" }}>
                        <b>💙 進階</b>
                        {" 15:00–16:30 "}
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
                      </span>
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 18:00–19:30 "}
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
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      日
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      <span style={{ color: "#C25700" }}>
                        <b>🧡 初級</b>
                        {" 10:00–11:30 "}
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
                      </span>
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      －
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
              <summary style={{ fontWeight: "700", cursor: "pointer" }}>116 年老師放假日</summary>
              <div style={{ paddingTop: "8px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                    <tbody>
                      <tr>
                        <th
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                            background: "#F6C9D5",
                          }}
                        >
                          月份
                        </th>
                        <th
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                            background: "#F6C9D5",
                          }}
                        >
                          日期
                        </th>
                        <th
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                            background: "#F6C9D5",
                          }}
                        >
                          說明
                        </th>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          1 月
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          12/31（四）–1/2（六）
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          跨年放假
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          2 月
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          2/1（一）–2/14（日）
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          過年放假 2 週
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          3 月
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          3/17（三）–3/21（日）
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          老師健康假
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          4 月
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          4/2（五）–4/6（二）
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          清明節＋兒童節
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
            <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
              <summary style={{ fontWeight: "700", cursor: "pointer" }}>
                國小放學時間參考（數字代表年級）
              </summary>
              <div style={{ paddingTop: "8px" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                    <tbody>
                      <tr>
                        <th
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                            background: "#F6C9D5",
                          }}
                        >
                          星期
                        </th>
                        <th
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                            background: "#F6C9D5",
                          }}
                        >
                          中午放學
                        </th>
                        <th
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                            background: "#F6C9D5",
                          }}
                        >
                          下午放學
                        </th>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          一
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          1、2
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          3–6
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          二
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          －
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          1–6
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          三
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          1–6
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          －
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          四
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          1、2
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          3–6
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          五
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          1–4
                        </td>
                        <td
                          style={{
                            border: "2px solid #B7CAE3",
                            padding: "10px 12px",
                            textAlign: "left",
                            verticalAlign: "top",
                          }}
                        >
                          5、6
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
            <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
              <summary style={{ fontWeight: "700", cursor: "pointer" }}>新竹市 115 學年度學校行事曆</summary>
              <div style={{ paddingTop: "8px" }}>
                <img
                  src="/images/calendar.png"
                  alt="新竹市各級學校 115 學年度學校行事曆"
                  style={{ display: "block", width: "100%", borderRadius: "16px" }}
                />
              </div>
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
              課程收費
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
              課程方案
            </h3>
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
                  borderColor: "#C25700",
                  color: "#C25700",
                }}
              >
                <div style={{ borderRadius: "16px", overflow: "hidden", marginBottom: "16px" }}>
                  <img
                    src="/images/c-20.jpg"
                    alt="初級班的孩子開心地讀故事書"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
                <h4 style={{ margin: "0", fontSize: "22px" }}>🧡 初級班（小一～小三）</h4>
                <p style={{ fontSize: "30px", fontWeight: "700", margin: "0" }}>$8,000／期</p>
                <p style={{ margin: "0" }}>試上課 $800／堂</p>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
                  borderColor: "#0A66D6",
                  color: "#0A66D6",
                }}
              >
                <div style={{ borderRadius: "16px", overflow: "hidden", marginBottom: "16px" }}>
                  <img
                    src="/images/c-21.jpg"
                    alt="進階班的孩子認真思考和寫筆記"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
                <h4 style={{ margin: "0", fontSize: "22px" }}>💙 進階班（小四～小六）</h4>
                <p style={{ fontSize: "30px", fontWeight: "700", margin: "0" }}>$9,000／期</p>
                <p style={{ margin: "0" }}>試上課 $900／堂</p>
              </div>
            </div>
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
              收費與繳費方式
            </h3>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>每期 10 堂，每堂 1.5 小時</li>
              <li>費用包含老師自編專屬教材，市售教材費另計</li>
              <li>一次繳一期 10 堂；試上課於當日下課後繳費</li>
              <li>完成線上報名後，加入官方 LINE 確認報名狀態</li>
              <li>可用現金，或加老師私人 LINE 繳費</li>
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
              試上課流程
            </h3>
            <p>讓孩子和家長實際體驗上課方式、師生互動、課堂節奏與教學理念，再決定是否報名。</p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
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
                <div style={{ borderRadius: "16px", overflow: "hidden", marginBottom: "16px" }}>
                  <img
                    src="/images/c-22.jpg"
                    alt="1. 試上課"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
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
                  1. 試上課
                </h4>
                <p style={{ margin: "0" }}>
                  不開放家長旁聽，孩子能更自在表現，老師也能看清學習狀況，建立信任和默契。
                </p>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
                }}
              >
                <div style={{ borderRadius: "16px", overflow: "hidden", marginBottom: "16px" }}>
                  <img
                    src="/images/c-23.jpg"
                    alt="2. 試上課繳費"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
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
                  2. 試上課繳費
                </h4>
                <p style={{ margin: "0" }}>試上課結束後繳交費用。</p>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
                }}
              >
                <div style={{ borderRadius: "16px", overflow: "hidden", marginBottom: "16px" }}>
                  <img
                    src="/images/c-24.jpg"
                    alt="3. 正式課程報名"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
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
                  3. 正式課程報名
                </h4>
                <p style={{ margin: "0" }}>
                  以一期 10 堂為單位收費。若該班已上到第 4 堂，只需繳第 4 到第 10 堂（共 7 堂）。
                </p>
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
              課程規劃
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
              小班制優勢
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
                gap: "24px",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/c-25.jpg"
                  alt="老師看得見每個孩子的反應"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <div style={{ padding: "14px 16px 18px" }}>
                  <b style={{ fontSize: "18px", lineHeight: "1.5" }}>老師看得見每個孩子的反應</b>
                </div>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/c-26.jpg"
                  alt="提問能依孩子程度調整"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <div style={{ padding: "14px 16px 18px" }}>
                  <b style={{ fontSize: "18px", lineHeight: "1.5" }}>提問能依孩子程度調整</b>
                </div>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/c-27.jpg"
                  alt="沒有人會被忽略或被聲音淹沒"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
                <div style={{ padding: "14px 16px 18px" }}>
                  <b style={{ fontSize: "18px", lineHeight: "1.5" }}>沒有人會被忽略或被聲音淹沒</b>
                </div>
              </div>
            </div>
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
              分班與閱讀能力檢測
            </h3>
            <p>
              依年級分班。正式上課進行「閱讀能力檢測」，評估六大能力的相對弱項，提供加強方向與短期目標；此後每期第二堂課複測，追蹤成長。
            </p>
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
              課程主題
            </h3>
            <div
              style={{ borderRadius: "16px", overflow: "hidden", maxWidth: "640px", margin: "0 auto 20px" }}
            >
              <img
                src="/images/c-28.jpg"
                alt="從國學經典到科技前線的課程主題"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                <tbody>
                  <tr>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      分類
                    </th>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      說明
                    </th>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      國學經典
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      理解古人的智慧與思想
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      西方經典
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      拓展文化視野與想像力
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      國際視野
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      認識各國人物與時事，培養多元視角
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      科技前線
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      科技領袖與創新故事
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      健康教育
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      身體與健康知識，建立正確生活觀念
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      大人書小孩讀
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      用孩子能理解的方式讀暢銷書
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      上台發表
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      分享觀點與心得，訓練表達與思辨
                    </td>
                  </tr>
                </tbody>
              </table>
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
              常見問題
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "40px",
                alignItems: "start",
              }}
            >
              <div style={{ borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/c-29.jpg"
                  alt="老師親切地回答家長的問題"
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                />
              </div>
              <div>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>請假和補課規定</summary>
                  <div style={{ paddingTop: "8px" }}>
                    <ul style={{ margin: "0", paddingLeft: "20px" }}>
                      <li>一期 10 堂，可請假 2 次；請假不補課、不退費</li>
                      <li>請假 1–2 次：費用抵扣下一期</li>
                      <li>超過 2 次：超出部分不退費、不補課、不抵扣</li>
                      <li>國定假日、颱風假、老師事假：課程順延一週</li>
                      <li>臨時請假請於上課前 12 小時告知</li>
                      <li>孩子有感冒症狀，請幫孩子請假</li>
                      <li>每節是獨立主題，請假一堂不影響整體學習</li>
                    </ul>
                  </div>
                </details>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>為什麼不提供補課制度？</summary>
                  <div style={{ paddingTop: "8px" }}>
                    補課容易讓人覺得缺席沒關係。讀力閱讀重視規律學習與深度體驗：小班每堂都珍貴、凝聚力來自規律出席、思考力需要穩定節奏。
                  </div>
                </details>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>大班是否可以報名？</summary>
                  <div style={{ paddingTop: "8px" }}>
                    目前招收小一到小六。大班孩子即使能順利朗讀，還不太能真正理解文章，建議先親子共讀繪本，小一再來更合適。
                  </div>
                </details>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>
                    低年級閱讀能力好，能上進階班嗎？
                  </summary>
                  <div style={{ paddingTop: "8px" }}>
                    報名後會做閱讀能力測驗。初級班測驗接近滿分，可詢問老師進行進階班測驗，評估後與家長討論是否直上。
                  </div>
                </details>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>和學校課綱有關嗎？</summary>
                  <div style={{ paddingTop: "8px" }}>
                    教材著重國學經典、世界名著，和課綱沒有直接關係。培養思考力、表達力、批判思考，讓孩子真的懂為什麼、表達更有邏輯、敢問問題、主動思考。成績不一定直接影響，但學習興趣和理解深度會明顯提升。
                  </div>
                </details>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>臨時插班會跟不上嗎？</summary>
                  <div style={{ paddingTop: "8px" }}>不會。每節都是獨立主題，隨時加入都可以。</div>
                </details>
                <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>課前需要買書或教材嗎？</summary>
                  <div style={{ paddingTop: "8px" }}>
                    不需要。老師自編講義包含在學費內；市售閱讀評量依孩子程度選購，需額外收費。評量的練習與討論是課程的一部分。
                  </div>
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
              為什麼選擇讀力閱讀？
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                <tbody>
                  <tr>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      項目
                    </th>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      讀力閱讀
                    </th>
                    <th
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                        background: "#F6C9D5",
                      }}
                    >
                      傳統補習班
                    </th>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      教學目標
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      獨立思考、勇敢表達、解決問題
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      考試成績、應試技巧
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      課程內容
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      經史子集、國學經典、世界名著
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      課本重點＋考試題型
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      教學深度
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      古人智慧→現代應用→孩子思考
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      課綱文章→短期記憶→練習題
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      教學方式
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      大量提問，引導思考表達
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      老師講授、被動聆聽
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      班級形式
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      按閱讀能力分班
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      年級分班
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      班級人數
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      最多 4 人
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      10–20 人或更多
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      表達訓練
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      每堂大量表達，另有發表課
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      沒有或只有考試
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      中途加入
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      每次獨立主題，隨時跟上
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      進度式，難跟上
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      孩子改變
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      思考力、表達力、終身學習習慣
                    </td>
                    <td
                      style={{
                        border: "2px solid #B7CAE3",
                        padding: "10px 12px",
                        textAlign: "left",
                        verticalAlign: "top",
                      }}
                    >
                      短期成績提高、會做題
                    </td>
                  </tr>
                </tbody>
              </table>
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
              上課地點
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
              教室地址
            </h3>
            <p>
              新竹市東區關東路 310 號<br />
              新莊車站入口右邊，機車停車位走到底最右邊邊間，看到木門和很大落地窗就是囉～
            </p>
            <p>
              <a
                href="https://maps.app.goo.gl/g6dqhUyKJDpgRBXj7"
                target="_blank"
                rel="noopener"
                style={{ color: "#52638E", fontWeight: "700" }}
              >
                打開 Google 地圖
              </a>
            </p>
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
              怎麼走到教室
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
                gap: "24px",
              }}
            >
              <figure style={{ margin: "0" }}>
                <img
                  src="/images/way1.jpg"
                  alt="關新路到底，看到新莊車站，右轉進機車停車場"
                  style={{
                    display: "block",
                    width: "100%",
                    aspectRatio: "4/3",
                    objectFit: "contain",
                    background: "#D4E6FC",
                    borderRadius: "16px",
                  }}
                />
                <figcaption>關新路到底，看到新莊車站，右轉進機車停車場</figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <img
                  src="/images/way2.jpg"
                  alt="停車場走到底，最右邊那間（被植物遮住）"
                  style={{
                    display: "block",
                    width: "100%",
                    aspectRatio: "4/3",
                    objectFit: "contain",
                    background: "#D4E6FC",
                    borderRadius: "16px",
                  }}
                />
                <figcaption>停車場走到底，最右邊那間（被植物遮住）</figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <img
                  src="/images/way3.jpg"
                  alt="鞋子放外面就能進來，室內有拖地"
                  style={{
                    display: "block",
                    width: "100%",
                    aspectRatio: "4/3",
                    objectFit: "contain",
                    background: "#D4E6FC",
                    borderRadius: "16px",
                  }}
                />
                <figcaption>鞋子放外面就能進來，室內有拖地</figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
