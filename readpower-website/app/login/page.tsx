"use client";

import { useState } from "react";
import SiteShell from "@/components/SiteShell";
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
    <SiteShell active="/login">
      <main className="page narrow">
        <div className="panel">
          <h1>家長登入</h1>
          <p>
            購買講義的家長，登入後可以看老師預錄的兩支影片。
            <br />
            請輸入老師提供給您的帳號與密碼
          </p>
          <form onSubmit={handleLogin}>
            <label>
              帳號（Email）
              <input
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="請輸入帳號"
                required
              />
            </label>
            <label>
              密碼
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="請輸入密碼"
                required
              />
            </label>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <button type="submit" disabled={loading} className="button">
              {loading ? "登入中…" : "登入觀看影片"}
            </button>
          </form>
          <p className="small">
            帳號密碼由老師手動開通後提供
            <br />
            如有問題請
            <a href="https://line.me/R/ti/p/@133exwni" target="_blank" rel="noopener noreferrer">
              用 LINE 聯繫老師
            </a>
            <br />
            美國的家長也可以
            <a href="https://www.instagram.com/readpoweredu" target="_blank" rel="noopener noreferrer">
              用 IG 私訊老師
            </a>
          </p>
        </div>
        <p className="center">
          還沒有購買？<Link href="/handouts/neuroplasticity">先看講義介紹</Link>
        </p>
      </main>
    </SiteShell>
  );
}
