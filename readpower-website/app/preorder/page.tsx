import type { Metadata } from "next";
import Link from "next/link";
import ActionBar from "@/components/ActionBar";
import { TaiwanFlag } from "@/components/Flags";
import OrderPolicy from "@/components/OrderPolicy";
import { LINE_URL } from "@/lib/links";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "神經可塑性教材訂購 台灣版｜讀力閱讀",
  description: "神經可塑性教材的內容、售價、訂購流程與訂購表單。",
  openGraph: { images: ["/images/share-handouts.jpg"] },
};

const TAIWAN_FORM = "https://aromatic-horn-b46.notion.site/e998b337728a827b9b6481925e0abd99?pvs=105";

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
  ["填寫訂購表單", "不需先付款。"],
  ["老師以 Email 寄出賣貨便下單連結", "預計 2027 年 1 月中旬起，依填表順序寄送，初級版和進階版時間相同。"],
  ["收到 Email 的賣貨便連結後，請完成下單，訂單才算成立", "沒收到信時，請先查看垃圾郵件匣。"],
  ["到 7-ELEVEN 取貨付款", "預計 2027 年 1 月中旬起出貨，僅限台灣地區。"],
  ["老師確認付款後開通帳號", "登入官網即可觀看影片。"],
];

export default function PreorderPage() {
  return (
    <SiteShell active="/handouts">
      <main className="page preorder">
        <section className="intro">
          <div className="wrap">
            <h1>
              神經可塑性教材訂購 <span className="nowrap">台灣版</span>
            </h1>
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
          <h2>填寫訂購表單</h2>
          <div className="notice">
            <b>重要：填完表單還沒有完成購買</b>
            <p>填完表單後，老師會再用 Email 把賣貨便的下單連結寄給您。收到連結並完成下單後，訂單才算成立。</p>
            <p>
              有任何問題，請用
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer">
                官方 LINE
              </a>
              問老師。
            </p>
          </div>
          <div id="forms" className="forms">
            <a className="form-button dark" href={TAIWAN_FORM} target="_blank" rel="noopener noreferrer">
              <TaiwanFlag />
              <span>
                台灣訂購：<span>填寫訂購表單</span>
              </span>
            </a>
            <p>NT$599，免運費</p>
          </div>
          <p className="small">
            請確認 Email 填寫正確，下單連結會寄到這個信箱。若沒收到，請先查看垃圾郵件匣。
          </p>
          <OrderPolicy />
        </section>

        <section className="owners">
          <h2>已經購買了嗎？</h2>
          <p>老師開通帳號後，登入就能觀看影片。</p>
          <Link href="/login" className="button light">
            已購買家長登入
          </Link>
        </section>
        <ActionBar watch={["forms"]} actions={[{ href: "#forms", label: "前往填寫訂購表單" }]} />
      </main>
    </SiteShell>
  );
}
