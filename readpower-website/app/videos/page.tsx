"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function VideosPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        router.push("/login");
        return;
      }
      
      setUserEmail(session.user.email || null);
      setLoading(false);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push("/login");
      } else {
        setUserEmail(session.user.email || null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50">
        <p className="text-gray-500">檢查登入狀態中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-primary-800">
              專屬影片區
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              目前登入：{userEmail}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-primary-600 underline"
          >
            登出
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-8 text-sm text-amber-800">
          <p className="font-medium">⚠️ 重要提醒</p>
          <p className="mt-1">
            本影片僅供購買家長個人使用，請勿側錄、轉傳或公開分享。
            影片已加上浮水印保護。
          </p>
        </div>

        <div className="space-y-8">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-primary-700 mb-2">
              1. 家長閱讀引導與提問指南
            </h2>
            <p className="text-gray-500 text-sm mb-4">約 10 分鐘 · 直式影片</p>
            
            <div className="aspect-[9/16] max-w-sm mx-auto bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center text-gray-400">
                <div className="text-4xl mb-2">🎬</div>
                <p className="text-sm">影片上傳後會顯示在這裡</p>
                <p className="text-xs mt-1">（目前為預留位置）</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-bold text-primary-700 mb-2">
              2. 老師全文帶讀影片
            </h2>
            <p className="text-gray-500 text-sm mb-4">約 10 分鐘 · 直式影片</p>
            
            <div className="aspect-[9/16] max-w-sm mx-auto bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center text-gray-400">
                <div className="text-4xl mb-2">🎬</div>
                <p className="text-sm">影片上傳後會顯示在這裡</p>
                <p className="text-xs mt-1">（目前為預留位置）</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/" className="text-primary-600 hover:underline text-sm">
            ← 返回首頁
          </Link>
        </div>
      </div>
    </div>
  );
}
