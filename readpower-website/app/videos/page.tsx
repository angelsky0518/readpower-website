"use client";

import { useEffect, useState } from "react";
import SiteShell from "@/components/SiteShell";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

/** 家長姓名由老師在 /teacher 開通帳號時填寫。 */
const nameOf = (user: User) =>
  String(user.app_metadata?.parent_name || user.user_metadata?.display_name || "");

const videos = [
  [
    "家長教材使用教學影片",
    "由 Reese 老師親自示範如何使用教材，以及如何依照孩子的學習階段進行引導。",
    "/images/p10.jpg",
  ],
  [
    "Reese 老師全文朗讀影片",
    "由 Reese 老師親自朗讀整篇文章，孩子可以一邊聆聽、一邊閱讀紙本教材。",
    "/images/p11.jpg",
  ],
];

export default function VideosPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      setUserEmail(session.user.email || null);
      setName(nameOf(session.user));
      setLoading(false);
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push("/login");
      } else {
        setUserEmail(session.user.email || null);
        setName(nameOf(session.user));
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
      <SiteShell active="/login">
        <main className="page narrow center">檢查登入狀態中…</main>
      </SiteShell>
    );
  }

  return (
    <SiteShell active="/login">
      <main className="page wrap" style={{ paddingBottom: 56 }}>
        <div className="videos-top">
          <h1>講義搭配影片</h1>
          <button type="button" onClick={handleLogout} className="button light">
            登出
          </button>
        </div>
        {name && (
          <p className="hello">
            <b>{name}，您好！</b>
          </p>
        )}
        <p>
          登入帳號：{userEmail}
          <br />
          觀看期限：<b>不限時間，隨時都能看</b>
        </p>
        <div className="video-list">
          {videos.map(([name, text, image]) => (
            <article key={name}>
              <div className="cover">
                <img src={image} alt="" />
                <b>影片準備中</b>
              </div>
              <h2>{name}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="small">影片僅供購買家庭使用，請勿側錄、轉傳或公開分享。</p>
      </main>
    </SiteShell>
  );
}
