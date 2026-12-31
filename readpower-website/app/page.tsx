import Header from "@/components/Header";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-cream-100">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-800 leading-tight mb-4">
              讀出思考力
              <br />
              <span className="text-primary-600">閱讀素養課</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              用古今中外的經典故事，訓練孩子六大閱讀核心能力。
              <br />
              讓孩子成為勇於挑戰、不怕失敗的冒險家。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/courses" className="btn-primary text-center">
                查看實體課程
              </Link>
              <Link href="/preorder" className="btn-secondary text-center">
                神經可塑性講義預購
              </Link>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="w-full max-w-md aspect-[16/9] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/0a0604e7-7cca-4018-b014-0c4d8ed8a325.jpg"
                alt="讀力閱讀 - 皮克斯風格小朋友閱讀"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 孩子常見困擾 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-primary-800 mb-10">
          孩子也有以下困擾？
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "很少主動閱讀，甚至排斥",
            "詞彙量不足，詞不達意",
            "不喜歡長篇閱讀，一看到字數太多就失去耐心",
            "能掌握學校課本內容，但考試成績卻不盡理想",
            "數學計算能力沒問題，但題目看不懂，導致成績沒有起色",
          ].map((item, i) => (
            <div
              key={i}
              className="card p-6 hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold mb-3">
                {i + 1}
              </div>
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center bg-primary-50 rounded-3xl p-8">
          <p className="text-xl font-medium text-primary-800">
            其實這些狀況，很明顯都是「閱讀能力」出了問題
          </p>
          <p className="mt-2 text-gray-600">
            而閱讀能力將終生左右孩子的學習效率，長遠影響未來的競爭力
          </p>
        </div>
      </section>

      {/* 關於老師 */}
      <section className="bg-cream-100 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary-800 mb-10">關於老師</h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                嗨！我是 Reese，讀力閱讀的創辦人。
              </p>
              <p className="text-gray-600 leading-relaxed">
                AI 時代的孩子，最需要的不再只是「記憶力」，而是「思考力」。
                你能背的，AI 全背得出來，而且更快、更準、更多，卻又真假難辨。
                因此具備「獨立思考」的能力，才是將來孩子是否能脫穎而出的關鍵。
                <br />
                <br />
                我相信透過閱讀，能讓孩子成為勇於挑戰、不怕失敗的冒險家。
              </p>
              <div className="mt-8 inline-block bg-white rounded-2xl px-6 py-4 shadow-sm">
                <p className="font-medium text-primary-700">
                  六大閱讀核心能力
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  重點擷取 · 深度理解 · 歸納整合 · 推斷預測 · 邏輯表達 · 批判思考
                </p>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="/teacher.jpg"
                  alt="Reese 老師與學生上課照片"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-primary-800 mb-4">
          準備好開始了嗎？
        </h2>
        <p className="text-gray-600 mb-8">
          無論是實體課程或講義預購，都可以從官網開始。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/courses" className="btn-primary">
            查看實體課程
          </Link>
          <Link href="/login" className="btn-secondary">
            家長登入看影片
          </Link>
        </div>
      </section>
    </div>
  );
}
