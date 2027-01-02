import type { Metadata } from "next";
import Link from "next/link";
import ActionBar from "@/components/ActionBar";
import { IG_URL, LINE_URL } from "@/lib/links";
import { UsFlag } from "@/components/Flags";
import OrderPolicy from "@/components/OrderPolicy";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "神經可塑性 美國版｜讀力閱讀",
  description: "美國地區的教材訂購步驟、費用與出貨時間。",
  openGraph: { images: ["/images/share-handouts.jpg"] },
};

export default function BuyUSPage() {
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
              <Link href="/handouts/neuroplasticity" style={{ color: "#52638E" }}>
                回神經可塑性介紹
              </Link>
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px",
                marginBottom: "12px",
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
              <h1
                style={{
                  display: "table",
                  margin: "0",
                  fontSize: "36px",
                  lineHeight: "1.5",
                  padding: "8px 24px",
                  borderRadius: "14px",
                  background: "#FBE7A1",
                }}
              >
                神經可塑性 美國版
              </h1>
            </div>
            <p style={{ margin: "0" }}>
              <b style={{ fontSize: "36px" }}>US$49</b>／組，境內免運費
            </p>
            <p>前 15 筆訂單早鳥優惠：每組 US$39，現省 US$10</p>
            <div className="notice">
              <b>重要：填完表單還沒有完成訂購</b>
              <ol>
                <li>填寫這張訂購表單。</li>
                <li>
                  到{" "}
                  <a
                    href="https://www.paypal.com/ncp/payment/TSNLRRRU2QSVG"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PayPal 付款
                  </a>
                  ，請選擇正確的版本和數量。（收件人姓名和地址請和表單一致）
                </li>
                <li>
                  付款後，把付款完成的截圖和訂購人姓名私訊給老師，用{" "}
                  <a href={IG_URL} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>{" "}
                  或{" "}
                  <a href={LINE_URL} target="_blank" rel="noopener noreferrer">
                    LINE 官方帳號
                  </a>
                  都可以。
                </li>
                <li>老師確認付款後，安排出貨並開通影片帳號。</li>
                <li>
                  2027 年 1 月中旬開始出貨，之後的訂單在確認付款後 7 天內出貨，由 USPS 寄送。（僅限美國地區）
                </li>
              </ol>
            </div>
            <div id="signup" className="forms">
              <a
                className="form-button dark"
                href="https://aromatic-horn-b46.notion.site/1b08b337728a831eb99b018dd0ee0535?pvs=105"
                target="_blank"
                rel="noopener noreferrer"
              >
                <UsFlag />
                <span>
                  美國訂購：<span>填寫訂購表單</span>
                </span>
              </a>
            </div>
            <p>
              有問題可以用{" "}
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#52638E" }}>
                Instagram
              </a>{" "}
              或{" "}
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#52638E" }}>
                LINE 官方帳號
              </a>
              問老師
            </p>
            <OrderPolicy />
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
              一組教材包含
            </h2>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>實體閱讀教材：🧡 初級版附注音，💙 進階版不附注音</li>
              <li>家長閱讀引導與提問指南</li>
              <li>Reese 老師全文朗讀影片</li>
              <li>家長教材使用教學影片</li>
            </ul>
            <p>
              還不確定選哪個版本？
              <Link href="/handouts/neuroplasticity#compare" style={{ color: "#52638E", fontWeight: "700" }}>
                看 🧡 初級版和 💙 進階版比較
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
              海外家長怎麼選版本？
            </h2>
            <p>
              考量海外孩子接觸中文的環境與學習經驗不同，建議依照孩子目前的繁體中文閱讀能力與理解程度選擇，不一定要按照孩子在美國就讀的年級區分。
            </p>
            <p>
              如果孩子的中文閱讀能力仍在建立中，即使已經是中高年級，也可以從初級版開始，搭配老師的文章朗讀影片及家長陪讀指南一起學習。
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
              訂購步驟
            </h2>
            <div
              style={{ display: "flex", gap: "6px", padding: "14px 0", borderBottom: "1px solid #B7CAE3" }}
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
                <b>填寫教材訂購表單</b>
                <br />
                選擇教材版本及數量，填寫訂購人姓名、收件人英文姓名、美國完整收件地址、聯絡電話與 Email。
              </div>
            </div>
            <div
              style={{ display: "flex", gap: "6px", padding: "14px 0", borderBottom: "1px solid #B7CAE3" }}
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
                <b>透過 PayPal 完成付款</b>
                <br />
                {"選擇正確的版本和數量，確認金額後付款。PayPal 的收件人姓名與寄送地址，請和訂購表單一致。 "}
                <a
                  href="https://www.paypal.com/ncp/payment/TSNLRRRU2QSVG"
                  target="_blank"
                  rel="noopener"
                  style={{ color: "#52638E", fontWeight: "700" }}
                >
                  打開 PayPal 付款頁
                </a>
              </div>
            </div>
            <div
              style={{ display: "flex", gap: "6px", padding: "14px 0", borderBottom: "1px solid #B7CAE3" }}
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
                <b>私訊老師確認付款</b>
                <br />
                {
                  "用 Instagram 或 LINE 官方帳號私訊老師，提供訂購人姓名，以及付款成功截圖或 PayPal 交易編號。老師核對無誤後，會回覆訂單確認訊息。 "
                }
                <a
                  href="https://www.instagram.com/readpoweredu"
                  target="_blank"
                  rel="noopener"
                  style={{ color: "#52638E", fontWeight: "700" }}
                >
                  打開 Instagram
                </a>
                ｜
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener"
                  style={{ color: "#52638E", fontWeight: "700" }}
                >
                  打開 LINE 官方帳號
                </a>
              </div>
            </div>
            <div
              style={{ display: "flex", gap: "6px", padding: "14px 0", borderBottom: "1px solid #B7CAE3" }}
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
                  4
                </b>
              </div>
              <div>
                <b>等待教材寄達</b>
                <br />
                老師確認付款後，安排出貨並開通影片帳號。教材寄出後，會提供物流追蹤資訊。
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
              出貨時間
            </h3>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>美國當地印刷、包裝，由 USPS 寄送。</li>
              <li>首批 2027 年 1 月中旬開始出貨，初級版和進階版時間相同。</li>
              <li>之後的訂單於確認付款後 7 天內出貨。</li>
              <li>7 天內出貨並非 7 天內送達，實際配送時間依 USPS 物流狀況為準。</li>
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
              訂購注意事項
            </h3>
            <ul style={{ margin: "0", paddingLeft: "20px" }}>
              <li>前 15 筆訂單，每組都是早鳥價 US$39，依照完成訂購及付款確認的順序保留。</li>
              <li>請務必確認收件地址及聯絡資訊正確。如需修改，請於出貨前用 Instagram 或 LINE 官方帳號告訴老師。</li>
              <li>提供的是繁體中文紙本教材及線上教學影片，不提供可下載的 PDF。</li>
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
              購買後怎麼看影片
            </h2>
            <div
              style={{ display: "flex", gap: "6px", padding: "14px 0", borderBottom: "1px solid #B7CAE3" }}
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
                <b>老師開通帳號</b>
                <br />
                老師確認訂單後，提供帳號與密碼。
              </div>
            </div>
            <div
              style={{ display: "flex", gap: "6px", padding: "14px 0", borderBottom: "1px solid #B7CAE3" }}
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
                <b>家長登入看影片</b>
                <br />
                從網站最上面的選單，按「登入看影片」進入。影片已包含在售價內。
              </div>
            </div>
            <p>
              觀看期限：<b>不限時間，隨時都能看</b>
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
              為什麼開放美國地區訂購？
            </h2>
            <p>
              分享《神經可塑性》的閱讀課程後，收到了許多來自美國家長的私訊，詢問是否也能購買讀力閱讀的教材。剛好在美國的朋友聖誕節回台灣，我順口詢問了一下她，沒想到她很爽快地答應，願意幫我處理美國當地的教材印刷與寄送！
            </p>
            <p>
              真的很開心，能讓遠在美國的孩子，也有機會接觸我用心設計的閱讀課程。希望沒有機會參加實體課程的孩子，也能在家跟著老師一起學習。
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
              給海外家長的一段話
            </h2>
            <p>
              在海外陪伴孩子學習中文，並不是一件容易的事情。但我希望中文對孩子而言，不只是一門需要學習的語言，更是一扇能夠探索世界的窗戶。
            </p>
            <p>
              希望在海外長大的孩子，不只是學習中文、認識中文，更能夠透過中文閱讀探索不同領域的知識，練習思考、討論與表達自己的觀點。
            </p>
            <p>也很期待讀力閱讀的教材，能夠陪伴遠在美國的孩子，一起閱讀、一起思考、一起成長。</p>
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
        <ActionBar
          watch={["signup"]}
          actions={[
            {
              href: "#signup",
              label: "填寫訂購表單",
            },
            { href: IG_URL, label: "IG 詢問", light: true },
            { href: LINE_URL, label: "LINE 詢問", light: true },
          ]}
        />
      </main>
    </SiteShell>
  );
}
