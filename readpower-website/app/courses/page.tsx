import Header from "@/components/Header";
import Link from "next/link";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-800 mb-2">實體課程</h1>
        <p className="text-gray-600 mb-10">
          小班制教學 · 1人即開班 · 最多4人
        </p>

        {/* 快速連結到原本 Notion */}
        <div className="card p-6 mb-10 bg-primary-50 border-primary-100">
          <h2 className="font-bold text-primary-800 mb-3">完整課程資訊</h2>
          <p className="text-sm text-gray-600 mb-4">
            最新課表、詳細規劃、收費方式與常見問題，請至原本官網查看：
          </p>
          <a
            href="https://aromatic-horn-b46.notion.site/3448b337728a80879686f66707593bc8"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block text-sm"
          >
            前往完整官網（Notion）→
          </a>
        </div>

        {/* 班別說明 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="card p-6">
            <div className="text-orange-500 font-bold text-lg mb-2">初階班</div>
            <p className="text-gray-600 text-sm mb-3">小一～小三</p>
            <p className="text-2xl font-bold text-primary-700">$8,000 / 期</p>
            <p className="text-sm text-gray-500 mt-1">10堂 · 每堂1.5小時</p>
            <p className="text-sm text-gray-500">試上課 $800 / 堂</p>
          </div>

          <div className="card p-6">
            <div className="text-blue-500 font-bold text-lg mb-2">進階班</div>
            <p className="text-gray-600 text-sm mb-3">小四～小六</p>
            <p className="text-2xl font-bold text-primary-700">$9,000 / 期</p>
            <p className="text-sm text-gray-500 mt-1">10堂 · 每堂1.5小時</p>
            <p className="text-sm text-gray-500">試上課 $900 / 堂</p>
          </div>
        </div>

        {/* 六大能力 */}
        <div className="card p-8 mb-10">
          <h2 className="text-xl font-bold text-primary-800 mb-4 text-center">
            六大閱讀核心能力
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            {[
              "重點擷取",
              "深度理解",
              "歸納整合",
              "推斷預測",
              "邏輯表達",
              "批判思考",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-cream-100 rounded-xl py-3 px-2 text-primary-700 font-medium"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* 報名入口 */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            想報名或了解更多？請透過原本的報名表單聯繫老師
          </p>
          <Link href="/" className="text-primary-600 hover:underline text-sm">
            ← 返回首頁
          </Link>
        </div>
      </div>
    </div>
  );
}
