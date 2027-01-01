import Link from "next/link";

/** 訂購按鈕下方的退貨與個資重點。完整內容在 /policy。 */
export default function OrderPolicy() {
  return (
    <ul className="order-policy">
      <li>
        <b>退貨：</b>收到教材後 7 天內可以退貨，退貨運費由讀力閱讀負擔。
        <Link href="/policy#return">看退貨說明</Link>
      </li>
      <li>
        <b>個資：</b>您填寫的資料只用於處理訂單、寄送教材、開通影片和不含姓名的統計。
        <Link href="/policy#privacy">看個資說明</Link>
      </li>
    </ul>
  );
}
