import Header from "@/components/Header";
import Link from "next/link";

export default function PreorderPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <Header />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-800 mb-2">
          神經可塑性教材預購
        </h1>
        <p className="text-gray-600 mb-10">
          專為國小小朋友設計的講義與引導影片
        </p>

        <div className="card p-8 mb-8">
          <h2 className="text-xl font-bold text-primary-700 mb-4">
            預購說明
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-2">
              <span className="text-primary-500">•</span>
              目前預購表單已收集完成
            </li>
            <li className="flex gap-2">
              <span className="text-primary-500">•</span>
              1月15日起會開賣貨便連結，並以 Email 通知訂購與出貨
            </li>
            <li className="flex gap-2">
              <span className="text-primary-500">•</span>
              購買後老師會手動為您開通帳號密碼，即可登入觀看兩個專屬影片
            </li>
          </ul>
        </div>

        <div className="card p-6 bg-primary-50 border-primary-100 mb-8">
          <h3 className="font-bold text-primary-800 mb-2">兩個專屬影片</h3>
          <ol className="list-decimal list-inside text-gray-700 space-y-1">
            <li>家長閱讀引導與提問指南</li>
            <li>老師全文帶讀影片</li>
          </ol>
          <p className="text-sm text-gray-500 mt-3">
            需使用帳號密碼登入後才能觀看（防側錄保護）
          </p>
        </div>

        <div className="text-center space-y-4">
          <p className="text-gray-600">
            預購相關問題請直接聯繫老師
          </p>
          <Link href="/login" className="btn-primary inline-block">
            已購買？前往登入看影片
          </Link>
          <div>
            <Link href="/" className="text-primary-600 hover:underline text-sm">
              ← 返回首頁
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
