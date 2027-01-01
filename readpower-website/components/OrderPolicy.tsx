import Link from "next/link";

/** 訂購按鈕下方的連結。完整內容在 /policy。 */
export default function OrderPolicy() {
  return (
    <p className="order-policy">
      訂購前請先看<Link href="/policy">退換貨與個資說明</Link>。
    </p>
  );
}
