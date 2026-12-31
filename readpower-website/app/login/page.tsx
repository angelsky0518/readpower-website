"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) {
        setError("帳號或密碼錯誤，請再試一次");
        setLoading(false);
        return;
      }

      if (data.user) {
        router.push("/videos");
      }
    } catch (err) {
      setError("登入時發生錯誤，請稍後再試");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-100 to-softpink-50">
      <Header />

      <div className="max-w-md mx-auto px-4 py-16">
        <div className="card p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-3xl">📚</span>
            </div>
            <h1 className="text-2xl font-bold text-primary-800">家長登入</h1>
            <p className="text-gray-500 text-sm mt-2">
              請輸入老師提供給您的帳號與密碼
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                帳號（Email）
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-primary-400 bg-cream-50"
                placeholder="請輸入帳號"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                密碼
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-primary-400 bg-cream-50"
                placeholder="請輸入密碼"
                required
              />
            </div>

            {error && (
              <div className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-60"
            >
              {loading ? "登入中..." : "登入觀看影片"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>帳號密碼由老師手動開通後提供</p>
            <p className="mt-1">如有問題請聯繫老師</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-primary-600 hover:underline text-sm">
            ← 返回首頁
          </Link>
        </div>
      </div>
    </div>
  );
}
