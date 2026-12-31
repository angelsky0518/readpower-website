import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-cream-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-primary-600 flex items-center justify-center">
            {/* Logo will be placed here */}
            <span className="text-white font-bold text-sm leading-tight text-center">
              讀力
              <br />
              閱讀
            </span>
          </div>
          <div>
            <div className="font-bold text-primary-700 text-lg">讀力閱讀</div>
            <div className="text-xs text-gray-500">ReadPower</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary-600 transition">
            首頁
          </Link>
          <Link href="/courses" className="hover:text-primary-600 transition">
            實體課程
          </Link>
          <Link href="/preorder" className="hover:text-primary-600 transition">
            講義預購
          </Link>
          <Link
            href="/login"
            className="btn-primary text-sm py-2 px-4"
          >
            家長登入
          </Link>
        </nav>

        {/* Mobile menu button - simple for now */}
        <Link
          href="/login"
          className="md:hidden btn-primary text-sm py-2 px-4"
        >
          登入
        </Link>
      </div>
    </header>
  );
}
