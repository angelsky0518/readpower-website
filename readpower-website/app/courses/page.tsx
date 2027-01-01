import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "實體課程｜讀力閱讀",
  description: "新竹正式課程與台中過年三日班，小班制閱讀思考課。",
  openGraph: { images: ["/images/share-courses.jpg"] },
};

export default function CoursesPage() {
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
              實體課程
            </h1>
            <p>用古今中外的經典故事培養閱讀素養。小一到小六，依年級分班。請先選擇上課地點。</p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
                gap: "24px",
                marginTop: "24px",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{ borderRadius: "16px", overflow: "hidden", width: "100%", marginBottom: "20px" }}
                >
                  <img
                    src="/images/c-17.jpg"
                    alt="新竹正式課程"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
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
                  新竹正式課程
                </h3>
                <div style={{ flex: "1", marginBottom: "20px" }}>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>每週固定時段上課，一期 10 堂</li>
                    <li>1 人即開班，最多 4 人</li>
                    <li>
                      <b style={{ color: "#C25700" }}>🧡 初級班 $8,000／期</b>
                      <br />
                      <b style={{ color: "#0A66D6" }}>💙 進階班 $9,000／期</b>
                    </li>
                    <li>新竹市東區關東路 310 號</li>
                  </ul>
                </div>
                <Link
                  href="/courses/hsinchu"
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
                  看新竹課程
                </Link>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "2px solid #D4E6FC",
                  borderRadius: "24px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{ borderRadius: "16px", overflow: "hidden", width: "100%", marginBottom: "20px" }}
                >
                  <img
                    src="/images/c-18.jpg"
                    alt="台中過年三日班"
                    loading="lazy"
                    style={{ display: "block", width: "100%", aspectRatio: "3/2", objectFit: "cover" }}
                  />
                </div>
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
                  台中過年三日班
                </h3>
                <div style={{ flex: "1", marginBottom: "20px" }}>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    <li>2027 年 2 月，連續三天，每天 2 小時</li>
                    <li>3 人開班，最多 5 人</li>
                    <li>
                      <b style={{ color: "#C25700" }}>🧡 初級班 $3,000</b>
                      <br />
                      <b style={{ color: "#0A66D6" }}>💙 進階班 $3,600</b>
                    </li>
                    <li>台中市西區精誠七街 4 號 1 樓</li>
                  </ul>
                </div>
                <Link
                  href="/courses/taichung"
                  style={{
                    display: "inline-block",
                    textDecoration: "none",
                    border: "1.5px solid #52638E",
                    borderRadius: "99px",
                    padding: "12px 32px",
                    fontWeight: "700",
                    letterSpacing: ".04em",
                    whiteSpace: "nowrap",
                    background: "#D4E6FC",
                    color: "#52638E",
                  }}
                >
                  看台中過年班
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
