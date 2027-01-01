import type { Metadata } from "next";
import Link from "next/link";
import ActionBar from "@/components/ActionBar";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "神經可塑性教材預購｜讀力閱讀",
  description: "神經可塑性教材的內容、售價、訂購流程與預購表單。",
  openGraph: { images: ["/images/share-handouts.jpg"] },
};

const TAIWAN_FORM = "https://aromatic-horn-b46.notion.site/e998b337728a827b9b6481925e0abd99?pvs=105";
const US_FORM = "https://aromatic-horn-b46.notion.site/1b08b337728a831eb99b018dd0ee0535?pvs=105";

const contents = [
  ["紙本閱讀教材", "故事、插圖和六大閱讀能力的引導問題與練習。"],
  ["家長閱讀引導與提問指南", "提供問題、參考回答和延伸討論方向，不用自己備課。"],
  ["Reese 老師全文朗讀影片", "孩子可以一邊聽，一邊讀紙本教材。"],
  ["家長教材使用教學影片", "老師親自示範怎麼使用教材、怎麼引導孩子。"],
];

const versions = [
  ["初級版", "建議小一至小三", "有注音", "/images/beg-02.jpg"],
  ["進階版", "建議小四至小六", "無注音", "/images/adv-01.jpg"],
];

const steps = [
  ["填寫預購表單", "不需先付款。"],
  ["老師以 Email 寄出賣貨便下單連結", "預計 2027 年 1 月中旬起，依填表順序寄送。"],
  ["收到 Email 後，請於 48 小時內完成下單，訂單才算成立", ""],
  ["到 7-ELEVEN 取貨付款", ""],
  ["老師確認付款後開通帳號", "登入官網即可觀看影片。"],
];

function TaiwanFlag() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 24">
      <path fill="#FE0000" d="M0 0h36v24H0z" />
      <path fill="#000095" d="M0 0h18v12H0z" />
      <path
        fill="#fff"
        d="m9 1.5.65 2.07L11.25 2.1l-.48 2.12 2.12-.47-1.47 1.6L13.5 6l-2.08.65 1.47 1.6-2.12-.47.48 2.12-1.6-1.47L9 10.5l-.65-2.07-1.6 1.47.48-2.12-2.12.47 1.47-1.6L4.5 6l2.08-.65-1.47-1.6 2.12.47-.48-2.12 1.6 1.47z"
      />
      <circle cx="9" cy="6" r="2.5" fill="#000095" />
      <circle cx="9" cy="6" r="2.1" fill="#fff" />
    </svg>
  );
}

function UsFlag() {
  return (
    <svg aria-hidden="true" viewBox="0 0 39 26">
      <path fill="#fff" d="M0 0h39v26H0z" />
      <path stroke="#B22234" strokeWidth="2" d="M0 1h39M0 5h39M0 9h39M0 13h39M0 17h39M0 21h39M0 25h39" />
      <path fill="#3C3B6E" d="M0 0h16v14H0z" />
      <path
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="0 3"
        d="M2 2.5h13M3.5 5.5h10M2 8.5h13M3.5 11.5h10"
      />
    </svg>
  );
}

export default function PreorderPage() {
  return (
    <SiteShell active="/handouts">
      <main className="page preorder">
        <section className="intro">
          <div className="wrap">
            <h1>神經可塑性教材預購</h1>
            <p className="lead">大腦的使用說明書</p>
            <p>專為國小一到六年級設計的繁體中文閱讀教材。跟著小兔子福吉和貓頭鷹博士，一起探索大腦的祕密！</p>
            <p>孩子會知道，能力不是固定不變的。遇到挫折和困難時，可以更理解自己，也學會怎麼幫助自己。</p>
            <p>
              <Link href="/handouts/neuroplasticity">看完整的教材介紹</Link>
            </p>
          </div>
        </section>

        <section className="wrap">
          <h2>教材內容</h2>
          <ul className="pair">
            {contents.map(([name, text]) => (
              <li key={name} className="box">
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <h3 className="sub">選擇適合孩子的版本</h3>
          <div className="pair">
            {versions.map(([name, grade, zhuyin, image]) => (
              <div key={name} className="box">
                <img src={image} alt={`神經可塑性教材${name}封面`} />
                <div>
                  <h3>{name}</h3>
                  <p>
                    {grade}
                    <br />
                    {zhuyin}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap">
          <h2>台灣售價</h2>
          <div className="price">
            <b>NT$599</b>
            免運費，7-ELEVEN 取貨付款。
          </div>
        </section>

        <section className="wrap">
          <h2>台灣訂購流程</h2>
          <ol className="steps">
            {steps.map(([title, text], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <div>
                  <b>{title}</b>
                  {text}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap">
          <h2>填寫預購表單</h2>
          <div id="forms" className="pair forms">
            <div>
              <a className="form-button dark" href={TAIWAN_FORM} target="_blank" rel="noopener noreferrer">
                <TaiwanFlag />
                <span>
                  台灣預購：<span>填寫預購表單</span>
                </span>
              </a>
              <p>NT$599，免運費</p>
            </div>
            <div>
              <a className="form-button" href={US_FORM} target="_blank" rel="noopener noreferrer">
                <UsFlag />
                <span>
                  美國預購：<span>填寫預購表單</span>
                </span>
              </a>
              <p>費用與寄送方式請見表單</p>
            </div>
          </div>
          <p className="small">
            請確認 Email 填寫正確，下單連結會寄到這個信箱。若沒收到，請先查看垃圾郵件匣。
          </p>
        </section>

        <section className="owners">
          <h2>已經購買了嗎？</h2>
          <p>老師開通帳號後，登入就能觀看影片。</p>
          <Link href="/login" className="button light">
            已購買家長登入
          </Link>
        </section>
        <ActionBar watch={["forms"]} actions={[{ href: "#forms", label: "前往填寫預購表單" }]} />
      </main>
    </SiteShell>
  );
}
