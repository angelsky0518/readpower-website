import type { Metadata } from "next";
import { LINE_URL } from "@/lib/links";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "退貨與個資說明｜讀力閱讀",
  description: "教材的退貨、換貨方式，以及讀力閱讀怎麼使用您填寫的資料。",
};

const Contact = () => (
  <>
    <a href={LINE_URL} target="_blank" rel="noopener noreferrer">
      官方 LINE
    </a>
    或 Email（
    <a href="mailto:readpower.edu@gmail.com">readpower.edu@gmail.com</a>）
  </>
);

export default function PolicyPage() {
  return (
    <SiteShell>
      <main className="page">
        <div className="content policy">
          <h1 className="title">退貨與個資說明</h1>
          <p>這一頁適用於教材訂購，台灣版和美國版都一樣。實體課程的請假和退費，請看各上課地點的課程說明。</p>

          <h2 className="open-title" id="return">
            退貨說明
          </h2>
          <ul>
            <li>依消費者保護法，收到教材後 7 天內可以退貨，退貨運費由讀力閱讀負擔。</li>
            <li>可以拆開包裝、翻閱內容，確認是否適合孩子。</li>
            <li>退回的教材和家長指南要完整，不能有書寫、摺損或缺頁。如果有，會依減少的價值扣除退款金額。</li>
            <li>教材和影片受著作權保護，請不要影印、掃描、拍照留存或轉傳。</li>
          </ul>

          <h3>怎麼退貨</h3>
          <ol>
            <li>
              在 7 天內，用
              <Contact />
              告訴老師要退貨，並提供訂購人姓名。
            </li>
            <li>
              台灣版請在賣貨便的訂單按「申請退貨」，老師同意後，到 7-ELEVEN 寄回。美國版由老師告訴您怎麼寄回。
            </li>
            <li>老師收到並檢查教材後，在 15 天內退款。台灣版用銀行轉帳，美國版用 PayPal 退款。</li>
            <li>申請退貨後，搭配教材的影片帳號會停用。</li>
          </ol>

          <h3>收到的教材有問題</h3>
          <p>如果有缺頁、印刷不清楚、破損或寄錯版本，請拍照傳給老師，老師會免費補寄或更換。</p>

          <h2 className="open-title" id="privacy">
            個資說明
          </h2>
          <p>您在訂購表單填寫的資料，由讀力閱讀蒐集和保管。</p>
          <dl className="contact-list">
            <div>
              <dt>會填寫的資料</dt>
              <dd>
                台灣版：家長姓名、Email、IG／Threads 帳號、居住縣市、孩子的年級和閱讀程度。
                <br />
                美國版：除了上面的資料，還有 Facebook 名稱、收件人姓名、寄送地址和電話。
              </dd>
            </div>
            <div>
              <dt>用途</dt>
              <dd>處理訂單和付款、寄送教材、開通影片帳號、回覆您的問題，以及不含姓名的教材需求統計。</dd>
            </div>
            <div>
              <dt>誰會用到</dt>
              <dd>
                讀力閱讀，以及處理表單、付款、寄送和網站登入的服務。美國版還有協助印刷和寄送的美國合作人員。不會賣給或提供給無關的人。
              </dd>
            </div>
            <div>
              <dt>使用地區</dt>
              <dd>台灣、美國，以及上述服務存放資料的地區。</dd>
            </div>
            <div>
              <dt>保存多久</dt>
              <dd>
                保存到訂單、售後服務和影片帳號不再需要為止。法律規定要保存的資料，依法律規定的時間保存。
              </dd>
            </div>
            <div>
              <dt>您的權利</dt>
              <dd>
                您可以隨時要求查詢、複製、更正、停止使用或刪除您的資料，請用
                <Contact />
                告訴老師。
              </dd>
            </div>
            <div>
              <dt>可以不填嗎</dt>
              <dd>可以。但少了必填的資料，老師就沒辦法寄下單連結、寄送教材或開通影片帳號。</dd>
            </div>
          </dl>
          <p>讀力閱讀不會請您在表單填寫信用卡號碼或密碼。</p>
        </div>
      </main>
    </SiteShell>
  );
}
