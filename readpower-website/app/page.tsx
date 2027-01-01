import type { Metadata } from "next";
import Link from "next/link";
import Feedback from "@/components/Feedback";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "讀力閱讀｜國小閱讀素養",
  description: "用古今中外的經典故事，訓練孩子的六大閱讀核心能力。新竹正式課程、台中過年班與閱讀講義。",
};

export default function HomePage() {
  return (
    <SiteShell active="/">
      <section style={{ background: "#FBEADD" }}>
        <div
          style={{
            boxSizing: "border-box",
            width: "100%",
            maxWidth: "960px",
            margin: "0 auto",
            padding: "40px 20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "32px",
            alignItems: "center",
          }}
        >
          <div>
            <h1 style={{ margin: "0", lineHeight: "1.4", fontSize: "56px" }}>讀出思考力</h1>
            <p style={{ margin: "8px 0 0", fontSize: "20px", fontWeight: "700" }}>
              小一到小六，<span style={{ display: "inline-block" }}>新竹小班閱讀課，最多 4 人</span>
            </p>
            <p style={{ fontSize: "18px" }}>
              用古今中外的經典故事，訓練孩子的六大閱讀核心能力，讓孩子成為勇於挑戰、不怕失敗的冒險家。
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "300px" }}>
              <Link
                href="/courses/hsinchu"
                style={{
                  display: "inline-block",
                  textDecoration: "none",
                  border: "1.5px solid #52638E",
                  borderRadius: "99px",
                  padding: "12px 12px",
                  fontSize: "18px",
                  fontWeight: "700",
                  letterSpacing: ".04em",
                  whiteSpace: "nowrap",
                  background: "#52638E",
                  color: "#fff",
                  boxSizing: "border-box",
                  width: "100%",
                  textAlign: "center",
                }}
              >
                新竹正式課程報名
              </Link>
              <Link
                href="/courses/taichung"
                style={{
                  display: "inline-block",
                  textDecoration: "none",
                  border: "1.5px solid #52638E",
                  borderRadius: "99px",
                  padding: "12px 12px",
                  fontSize: "18px",
                  fontWeight: "700",
                  letterSpacing: ".04em",
                  whiteSpace: "nowrap",
                  background: "#D4E6FC",
                  color: "#52638E",
                  boxSizing: "border-box",
                  width: "100%",
                  textAlign: "center",
                }}
              >
                台中過年班報名
              </Link>
              <Link
                href="/handouts/neuroplasticity"
                style={{
                  display: "inline-block",
                  textDecoration: "none",
                  border: "1.5px solid #F7B06A",
                  borderRadius: "99px",
                  padding: "12px 12px",
                  fontSize: "18px",
                  fontWeight: "700",
                  letterSpacing: ".04em",
                  whiteSpace: "nowrap",
                  background: "#F7B06A",
                  color: "#3A4768",
                  boxSizing: "border-box",
                  width: "100%",
                  textAlign: "center",
                }}
              >
                神經可塑性教材訂購
              </Link>
            </div>
          </div>
          <img
            src="/images/hero-blend.jpg"
            alt="打開書本、眼睛發亮的小男孩與小女孩插畫"
            style={{ display: "block", width: "100%" }}
          />
        </div>
      </section>
      <section style={{ background: "#52638E", color: "#fff" }}>
        <div
          style={{
            boxSizing: "border-box",
            width: "100%",
            maxWidth: "960px",
            margin: "0 auto",
            padding: "40px 20px",
            paddingTop: "72px",
            paddingBottom: "72px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "32px",
            alignItems: "center",
          }}
        >
          <img
            src="/images/teacher.jpg"
            alt="Reese 老師與學生上課"
            style={{ width: "100%", maxWidth: "380px", borderRadius: "40px", justifySelf: "center" }}
          />
          <div>
            <h2 style={{ margin: "0 0 16px", fontSize: "26px" }}>嗨！我是 Reese</h2>
            <p>
              AI 時代的孩子，需要的不只是記憶力，更是思考力。你能背的，AI
              全背得出來，而且更快更多，卻又真假難辨。
            </p>
            <p>我相信透過閱讀，能讓孩子成為勇於挑戰、不怕失敗的冒險家。</p>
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
            孩子也有這些困擾嗎？
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(max(150px,22%),1fr))",
              gap: "16px",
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
                src="/images/home-02.jpg"
                alt="很少主動閱讀，甚至排斥"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>很少主動閱讀，甚至排斥</b>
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
                src="/images/home-03.jpg"
                alt="詞彙量不足，詞不達意"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>詞彙量不足，詞不達意</b>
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
                src="/images/home-04.jpg"
                alt="一看到長文，就失去耐心"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>一看到長文，就失去耐心</b>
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
                src="/images/home-05.jpg"
                alt="課本都會，考試卻看不懂題目"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>課本都會，考試卻看不懂題目</b>
              </div>
            </div>
          </div>
          <p style={{ margin: "24px 0 0", fontSize: "20px", fontWeight: "700" }}>
            其實這些狀況，都是「閱讀能力」出了問題。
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
            我怎麼幫助孩子？
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(max(150px,22%),1fr))",
              gap: "16px",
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
                src="/images/home-06.jpg"
                alt="1. 先檢測"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>1. 先檢測</b>
                <br />
                找出孩子比較弱的閱讀能力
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
                src="/images/home-07.jpg"
                alt="2. 小班引導"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>2. 小班引導</b>
                <br />
                依照孩子的程度，調整提問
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
                src="/images/home-08.jpg"
                alt="3. 大量討論"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>3. 大量討論</b>
                <br />
                每堂課都開口說，還會上台發表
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
                src="/images/home-09.jpg"
                alt="4. 再複測"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <b style={{ fontSize: "18px", lineHeight: "1.5" }}>4. 再複測</b>
                <br />
                每期第二堂課複測，看見孩子的進步
              </div>
            </div>
          </div>
          <details
            style={{ background: "#fff", borderRadius: "16px", padding: "14px 20px", marginTop: "24px" }}
          >
            <summary style={{ fontWeight: "700", cursor: "pointer" }}>看孩子上課前後的改變</summary>
            <div style={{ paddingTop: "12px" }}>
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
                        面向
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
                        課程前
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
                        課程後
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
                        問題解決
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        遇到困難就放棄或找大人
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        能冷靜分析，先自己想辦法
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
                        表達方式
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        「老師說…」較少自己的想法
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        「我覺得…因為…」說出理由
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
                        課堂參與
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        害怕發言、沉默
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        敢開口、主動發言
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
                        思考習慣
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        聽課被動，不問為什麼
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        常問為什麼，邏輯更清晰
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
                        對答深度
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        「我不知道」或一句話
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        回答有深度，自己思考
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
                        閱讀態度
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        不愛看書、被迫閱讀
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        主動找書來看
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
                        生活觀察
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        只關注眼前的事
                      </td>
                      <td
                        style={{
                          border: "2px solid #B7CAE3",
                          padding: "10px 12px",
                          textAlign: "left",
                          verticalAlign: "top",
                        }}
                      >
                        更多觀察反思，多面向思考
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </details>
          <p style={{ margin: "20px 0 0" }}>
            <Link href="/courses/hsinchu" style={{ color: "#52638E", fontWeight: "700" }}>
              看新竹實體課程
            </Link>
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
            六大閱讀能力
          </h2>
          <p style={{ margin: "0 0 24px", fontSize: "18px" }}>
            讀力閱讀的課程，<b>循序漸進地增加孩子的六種閱讀能力</b>：先讀懂，再想通，最後說得出、會判斷。
          </p>
          <ol
            style={{
              listStyle: "none",
              margin: "0",
              padding: "0",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: "6px",
              borderBottom: "8px solid #52638E",
            }}
          >
            <li
              style={{
                flex: "1",
                maxWidth: "96px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
                height: "180px",
                paddingTop: "12px",
                background: "#F7B2B2",
                color: "#3A4768",
                borderRadius: "14px 14px 0 0",
                fontWeight: "700",
              }}
            >
              <span>01.</span>
              <span style={{ writingMode: "vertical-rl", fontSize: "18px", letterSpacing: ".15em" }}>
                重點擷取
              </span>
            </li>
            <li
              style={{
                flex: "1",
                maxWidth: "96px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
                height: "204px",
                paddingTop: "12px",
                background: "#FACB98",
                color: "#3A4768",
                borderRadius: "14px 14px 0 0",
                fontWeight: "700",
              }}
            >
              <span>02.</span>
              <span style={{ writingMode: "vertical-rl", fontSize: "18px", letterSpacing: ".15em" }}>
                深度理解
              </span>
            </li>
            <li
              style={{
                flex: "1",
                maxWidth: "96px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
                height: "228px",
                paddingTop: "12px",
                background: "#FBE7A1",
                color: "#3A4768",
                borderRadius: "14px 14px 0 0",
                fontWeight: "700",
              }}
            >
              <span>03.</span>
              <span style={{ writingMode: "vertical-rl", fontSize: "18px", letterSpacing: ".15em" }}>
                歸納整合
              </span>
            </li>
            <li
              style={{
                flex: "1",
                maxWidth: "96px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
                height: "252px",
                paddingTop: "12px",
                background: "#BFE3C6",
                color: "#3A4768",
                borderRadius: "14px 14px 0 0",
                fontWeight: "700",
              }}
            >
              <span>04.</span>
              <span style={{ writingMode: "vertical-rl", fontSize: "18px", letterSpacing: ".15em" }}>
                推斷預測
              </span>
            </li>
            <li
              style={{
                flex: "1",
                maxWidth: "96px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
                height: "276px",
                paddingTop: "12px",
                background: "#A9CDF2",
                color: "#3A4768",
                borderRadius: "14px 14px 0 0",
                fontWeight: "700",
              }}
            >
              <span>05.</span>
              <span style={{ writingMode: "vertical-rl", fontSize: "18px", letterSpacing: ".15em" }}>
                邏輯表達
              </span>
            </li>
            <li
              style={{
                flex: "1",
                maxWidth: "96px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
                height: "300px",
                paddingTop: "12px",
                background: "#D0BCEB",
                color: "#3A4768",
                borderRadius: "14px 14px 0 0",
                fontWeight: "700",
              }}
            >
              <span>06.</span>
              <span style={{ writingMode: "vertical-rl", fontSize: "18px", letterSpacing: ".15em" }}>
                批判思考
              </span>
            </li>
          </ol>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
              gap: "24px",
              marginTop: "32px",
            }}
          >
            <div
              style={{
                background: "#fff",
                border: "2px solid #F7B2B2",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  background: "#F7B2B2",
                  color: "#3A4768",
                  padding: "10px 20px",
                  fontSize: "20px",
                }}
              >
                01. 重點擷取
              </h3>
              <img
                src="/images/home-10.jpg"
                alt="重點擷取"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "16px 20px 14px" }}>
                <p style={{ margin: "0 0 10px" }}>
                  <b>為什麼重要？</b>
                  <br />
                  抓得到重點，讀書才不會被細節帶走。
                </p>
                <p style={{ margin: "0" }}>
                  <b>上課怎麼做？</b>
                  <br />
                  讀完一段，用一句話說出最重要的事。
                </p>
                <details style={{ borderTop: "1px solid #B7CAE3", padding: "10px 0 0", marginTop: "12px" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>看詳細說明</summary>
                  <div style={{ paddingTop: "10px" }}>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>為什麼重要？</b>
                      <br />
                      文章一長，孩子容易讀了後面、忘了前面。抓得到重點，讀書和寫考題才不會被細節帶著走。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>我們怎麼培養？</b>
                      <br />
                      讀完一小段就停下來，問孩子：「這段最重要的一件事是什麼？」先用一句話回答，再練習找出每段的關鍵句，分清楚主要內容和細節。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>生活中看得到的改變</b>
                      <br />
                      看書快速找重點，筆記抓住核心
                    </p>
                  </div>
                </details>
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "2px solid #FACB98",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  background: "#FACB98",
                  color: "#3A4768",
                  padding: "10px 20px",
                  fontSize: "20px",
                }}
              >
                02. 深度理解
              </h3>
              <img
                src="/images/home-11.jpg"
                alt="深度理解"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "16px 20px 14px" }}>
                <p style={{ margin: "0 0 10px" }}>
                  <b>為什麼重要？</b>
                  <br />
                  讀懂原因，知識才會變成自己的。
                </p>
                <p style={{ margin: "0" }}>
                  <b>上課怎麼做？</b>
                  <br />
                  不只問「發生什麼」，更追問「為什麼」。
                </p>
                <details style={{ borderTop: "1px solid #B7CAE3", padding: "10px 0 0", marginTop: "12px" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>看詳細說明</summary>
                  <div style={{ paddingTop: "10px" }}>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>為什麼重要？</b>
                      <br />
                      認得每一個字，不代表真的讀懂。懂得背後的原因，知識才會變成自己的，不用死背。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>我們怎麼培養？</b>
                      <br />
                      不只問「發生什麼事」，更追問「為什麼」：角色為什麼這樣做？作者為什麼這樣寫？從字面一層一層讀到文章真正的意思。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>生活中看得到的改變</b>
                      <br />
                      讀完真正懂，能解釋為什麼這樣寫
                    </p>
                  </div>
                </details>
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "2px solid #FBE7A1",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  background: "#FBE7A1",
                  color: "#3A4768",
                  padding: "10px 20px",
                  fontSize: "20px",
                }}
              >
                03. 歸納整合
              </h3>
              <img
                src="/images/home-12.jpg"
                alt="歸納整合"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "16px 20px 14px" }}>
                <p style={{ margin: "0 0 10px" }}>
                  <b>為什麼重要？</b>
                  <br />
                  把零散的資訊，變成完整的想法。
                </p>
                <p style={{ margin: "0" }}>
                  <b>上課怎麼做？</b>
                  <br />
                  比較兩本書：哪裡一樣？哪裡不一樣？
                </p>
                <details style={{ borderTop: "1px solid #B7CAE3", padding: "10px 0 0", marginTop: "12px" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>看詳細說明</summary>
                  <div style={{ paddingTop: "10px" }}>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>為什麼重要？</b>
                      <br />
                      長篇文章的答案，常常分散在不同段落。會整合，才能把零散的資訊變成完整的想法。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>我們怎麼培養？</b>
                      <br />
                      先把同一篇文章的不同段落串起來，再比較多個故事：「這本書和上一本書，哪裡一樣？哪裡不一樣？」找出共通點和關聯。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>生活中看得到的改變</b>
                      <br />
                      連結不同科目知識，綜合資訊得結論
                    </p>
                  </div>
                </details>
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "2px solid #BFE3C6",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  background: "#BFE3C6",
                  color: "#3A4768",
                  padding: "10px 20px",
                  fontSize: "20px",
                }}
              >
                04. 推斷預測
              </h3>
              <img
                src="/images/home-13.jpg"
                alt="推斷預測"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "16px 20px 14px" }}>
                <p style={{ margin: "0 0 10px" }}>
                  <b>為什麼重要？</b>
                  <br />
                  答案沒寫出來，也能從線索推出來。
                </p>
                <p style={{ margin: "0" }}>
                  <b>上課怎麼做？</b>
                  <br />
                  常常問：「如果這樣，會發生什麼事？」
                </p>
                <details style={{ borderTop: "1px solid #B7CAE3", padding: "10px 0 0", marginTop: "12px" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>看詳細說明</summary>
                  <div style={{ paddingTop: "10px" }}>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>為什麼重要？</b>
                      <br />
                      很多答案不會直接寫出來，要從線索推出來。會推斷的孩子，做決定前也會先想到後果。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>我們怎麼培養？</b>
                      <br />
                      從生活情境開始，常常問：「如果這樣，你覺得會發生什麼事？」再回到文章裡找線索，根據已知推測未知。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>生活中看得到的改變</b>
                      <br />
                      預測故事後續、推測原因、預想後果
                    </p>
                  </div>
                </details>
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "2px solid #A9CDF2",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  background: "#A9CDF2",
                  color: "#3A4768",
                  padding: "10px 20px",
                  fontSize: "20px",
                }}
              >
                05. 邏輯表達
              </h3>
              <img
                src="/images/home-14.jpg"
                alt="邏輯表達"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "16px 20px 14px" }}>
                <p style={{ margin: "0 0 10px" }}>
                  <b>為什麼重要？</b>
                  <br />
                  心裡懂，也要說得清楚。
                </p>
                <p style={{ margin: "0" }}>
                  <b>上課怎麼做？</b>
                  <br />
                  每堂課大量討論，每期最後一堂上台發表。
                </p>
                <details style={{ borderTop: "1px solid #B7CAE3", padding: "10px 0 0", marginTop: "12px" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>看詳細說明</summary>
                  <div style={{ paddingTop: "10px" }}>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>為什麼重要？</b>
                      <br />
                      心裡懂，卻說不出來，別人就看不見孩子的想法。說得有條理，寫作和申論題也會更清楚。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>我們怎麼培養？</b>
                      <br />
                      每堂課大量討論，每期最後一堂上台發表，練習有條理說出想法。用「首先、接著、最後」重述故事，用「我覺得…因為…」說出理由。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>生活中看得到的改變</b>
                      <br />
                      說話更有邏輯，寫作更清楚，發言更踴躍
                    </p>
                  </div>
                </details>
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "2px solid #D0BCEB",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  background: "#D0BCEB",
                  color: "#3A4768",
                  padding: "10px 20px",
                  fontSize: "20px",
                }}
              >
                06. 批判思考
              </h3>
              <img
                src="/images/home-15.jpg"
                alt="批判思考"
                loading="lazy"
                style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
              />
              <div style={{ padding: "16px 20px 14px" }}>
                <p style={{ margin: "0 0 10px" }}>
                  <b>為什麼重要？</b>
                  <br />
                  AI 時代，更要會判斷真假。
                </p>
                <p style={{ margin: "0" }}>
                  <b>上課怎麼做？</b>
                  <br />
                  找證據，再從正反兩面想一想。
                </p>
                <details style={{ borderTop: "1px solid #B7CAE3", padding: "10px 0 0", marginTop: "12px" }}>
                  <summary style={{ fontWeight: "700", cursor: "pointer" }}>看詳細說明</summary>
                  <div style={{ paddingTop: "10px" }}>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>為什麼重要？</b>
                      <br />
                      網路和 AI 的資訊又多又快，卻真假難辨。會判斷的孩子，不會別人說什麼就信什麼。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>我們怎麼培養？</b>
                      <br />
                      質疑假設、尋找證據、多角度分析。請孩子引用原文支持自己的看法，再從正反兩面想一想，讓論述更完整。
                    </p>
                    <p style={{ margin: "0 0 12px" }}>
                      <b>生活中看得到的改變</b>
                      <br />
                      不盲信資訊，主動查證、會質疑
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Feedback />
    </SiteShell>
  );
}
