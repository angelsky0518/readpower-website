import type { Metadata } from "next";
import CourseFaq from "@/components/CourseFaq";
import { IG_URL, LINE_URL } from "@/lib/links";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "常見問題｜讀力閱讀",
  description: "實體課程和教材訂購的常見問題。",
};

export default function FaqPage() {
  return (
    <SiteShell active="/faq">
      <main className="page">
        <div className="content">
          <h1 className="title">常見問題</h1>
          <h2 className="open-title">實體課程</h2>
          <CourseFaq />
          <h2 className="open-title">教材訂購</h2>
          <div className="faq">
            <details>
              <summary>初級版和進階版怎麼選？</summary>
              <p>
                初級版建議小一到小三，全文有注音；進階版建議小四到小六，沒有注音。年級只是參考，也可以依照孩子目前的閱讀能力選擇。
              </p>
            </details>
            <details>
              <summary>台灣版怎麼訂購和付款？</summary>
              <p>
                先填寫訂購表單，不需先付款。老師會用 Email 寄出賣貨便下單連結，收到後請在 48
                小時內完成下單，再到 7-ELEVEN 取貨付款。
              </p>
            </details>
            <details>
              <summary>沒有收到下單連結怎麼辦？</summary>
              <p>
                下單連結預計 2027 年 1 月中旬起，依填表順序寄送。請先查看垃圾郵件匣，還是找不到的話，可以用
                LINE 問老師。
              </p>
            </details>
            <details>
              <summary>美國版怎麼訂購和付款？</summary>
              <p>
                先填寫訂購表單，再到 PayPal 付款，最後把付款完成的截圖和訂購人姓名，用
                Instagram 或 LINE 官方帳號私訊給老師。老師確認後才會出貨。
              </p>
            </details>
            <details>
              <summary>美國版怎麼寄送？</summary>
              <p>
                在美國當地印刷、包裝，由 USPS 寄送，價格已包含美國境內運費。首批 2027 年 1 月 15
                日開始出貨，之後的訂單在確認付款後 7 天內出貨。
              </p>
            </details>
            <details>
              <summary>初級版和進階版會一起出貨嗎？</summary>
              <p>會，兩個版本的出貨時間相同。</p>
            </details>
            <details>
              <summary>收到的教材有問題怎麼辦？</summary>
              <p>
                請拍照傳給老師，老師會免費補寄或更換。退換貨的詳細規定，請看{" "}
                <Link href="/policy#return">退換貨說明</Link>。
              </p>
            </details>
            <details>
              <summary>怎麼看影片？可以看多久？</summary>
              <p>老師確認付款後會開通帳號，登入官網就能觀看。影片包含在教材售價內，不限時間，隨時都能看。</p>
            </details>
          </div>
          <p>沒有找到答案嗎？可以直接用官方 LINE 問老師。</p>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="button">
            用 LINE 問老師
          </a>
          <p>
            美國的家長，也可以用{" "}
            <a href={IG_URL} target="_blank" rel="noopener noreferrer">
              Instagram 私訊
            </a>
            問老師。
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
