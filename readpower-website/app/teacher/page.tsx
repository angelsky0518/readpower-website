"use client";

import { useCallback, useEffect, useState } from "react";
import SiteShell from "@/components/SiteShell";
import { supabase } from "@/lib/supabase";

type Parent = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  lastSignInAt: string | null;
  disabled: boolean;
};
type Ready = { name: string; email: string; password: string };

const LOGIN_PAGE = "https://www.readpower.tw/login";

/** 產生好輸入的密碼，不用容易看錯的字（0、o、1、l、i）。 */
const newPassword = () => {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  const limit = 256 - (256 % chars.length);
  let result = "";
  while (result.length < 10) {
    for (const n of Array.from(crypto.getRandomValues(new Uint8Array(20)))) {
      if (n < limit && result.length < 10) result += chars[n % chars.length];
    }
  }
  return result;
};

const messageFor = ({ name, email, password }: Ready) =>
  `${name}您好，您的影片帳號已經開通了！\n\n登入網址：${LOGIN_PAGE}\n帳號：${email}\n密碼：${password}\n\n登入後就可以觀看影片，不限時間。影片僅供您的家庭使用，請不要把帳號分享給其他人，謝謝您！`;

const day = (value: string | null) =>
  value ? new Date(value).toLocaleDateString("zh-TW", { timeZone: "Asia/Taipei" }) : "還沒登入過";

async function api(method: string, body?: object) {
  const { data } = await supabase.auth.getSession();
  const response = await fetch("/api/parents", {
    method,
    headers: {
      Authorization: `Bearer ${data.session?.access_token || ""}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "發生錯誤，請再試一次");
  return result;
}

export default function TeacherPage() {
  const [state, setState] = useState<"loading" | "login" | "ready" | "blocked">("loading");
  const [parents, setParents] = useState<Parent[]>([]);
  const [form, setForm] = useState<Ready>({ name: "", email: "", password: "" });
  const [login, setLogin] = useState({ email: "", password: "" });
  const [ready, setReady] = useState<Ready | null>(null);
  const [copied, setCopied] = useState(false);
  const [edit, setEdit] = useState<{ id: string; kind: "name" | "password"; value: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return setState("login");
    try {
      setParents((await api("GET")).parents);
      setError("");
      setState("ready");
    } catch (e) {
      setError((e as Error).message);
      setState("blocked");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  };

  const showReady = (value: Ready) => {
    setReady(value);
    setCopied(false);
  };

  const signIn = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      const { error } = await supabase.auth.signInWithPassword({
        email: login.email.trim(),
        password: login.password,
      });
      if (error) throw new Error("帳號或密碼錯誤，請再試一次");
      await load();
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setParents([]);
    setReady(null);
    setError("");
    setState("login");
  };

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      const { parent } = await api("POST", form);
      setParents((list) => [parent, ...list]);
      showReady({ name: parent.name, email: parent.email, password: form.password.trim() });
      setForm({ name: "", email: "", password: "" });
    });
  };

  const change = (id: string, changes: object, done?: (parent: Parent) => void) =>
    run(async () => {
      const { parent } = await api("PATCH", { id, ...changes });
      setParents((list) => list.map((item) => (item.id === id ? parent : item)));
      setEdit(null);
      done?.(parent);
    });

  const copy = async () => {
    if (!ready) return;
    try {
      await navigator.clipboard.writeText(messageFor(ready));
      setCopied(true);
    } catch {
      setError("沒有複製成功，請直接選取下面的文字複製");
    }
  };

  const alert = error && (
    <p role="alert" className="error">
      {error}
    </p>
  );

  if (state === "loading") {
    return (
      <SiteShell>
        <main className="page narrow center">讀取中…</main>
      </SiteShell>
    );
  }

  if (state === "login" || state === "blocked") {
    return (
      <SiteShell>
        <main className="page narrow">
          <div className="panel">
            <h1>老師登入</h1>
            {state === "blocked" ? (
              <>
                {alert}
                <button type="button" className="button" onClick={signOut}>
                  換一個帳號登入
                </button>
              </>
            ) : (
              <form onSubmit={signIn} style={{ marginTop: 16 }}>
                <label>
                  老師帳號（Email）
                  <input
                    type="email"
                    autoComplete="username"
                    value={login.email}
                    onChange={(e) => setLogin({ ...login, email: e.target.value })}
                    required
                  />
                </label>
                <label>
                  密碼
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={login.password}
                    onChange={(e) => setLogin({ ...login, password: e.target.value })}
                    required
                  />
                </label>
                {alert}
                <button type="submit" className="button" disabled={busy}>
                  {busy ? "登入中…" : "登入"}
                </button>
              </form>
            )}
          </div>
        </main>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <main className="page">
        <div className="content teacher">
          <div className="videos-top">
            <h1>家長帳號管理</h1>
            <button type="button" className="button light" onClick={signOut}>
              登出
            </button>
          </div>

          <h2 className="open-title">開通新家長</h2>
          <form className="teacher-form" onSubmit={create}>
            <label>
              家長姓名
              <input
                type="text"
                autoComplete="off"
                maxLength={40}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>
            <label>
              帳號（家長的 Email）
              <input
                type="email"
                autoComplete="off"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </label>
            <label>
              密碼（8 個字以上）
              <input
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                minLength={8}
                maxLength={72}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </label>
            <div className="teacher-buttons">
              <button
                type="button"
                className="button light"
                onClick={() => setForm({ ...form, password: newPassword() })}
              >
                幫我產生密碼
              </button>
              <button type="submit" className="button" disabled={busy}>
                {busy ? "處理中…" : "開通帳號"}
              </button>
            </div>
          </form>
          {alert}

          {ready && (
            <section className="ready" aria-live="polite">
              <b>{ready.name}的帳號好了！把下面這段私訊給家長：</b>
              <pre>{messageFor(ready)}</pre>
              <button type="button" className="button" onClick={copy}>
                {copied ? "已複製" : "複製訊息"}
              </button>
              <p className="small">密碼只會在這裡顯示一次。離開前請先複製，忘記了可以在下面換新密碼。</p>
            </section>
          )}

          <h2 className="open-title">已開通的家長（{parents.length} 位）</h2>
          {parents.length === 0 && <p>還沒有開通的家長。</p>}
          <ul className="parent-list">
            {parents.map((parent) => (
              <li key={parent.id} className={parent.disabled ? "off" : undefined}>
                <div>
                  <b>{parent.name || "（還沒填姓名）"}</b>
                  {parent.disabled && <span className="tag">已停用</span>}
                  <br />
                  {parent.email}
                  <br />
                  <span className="small">
                    開通：{day(parent.createdAt)}　最近登入：{day(parent.lastSignInAt)}
                  </span>
                </div>
                {edit?.id === parent.id ? (
                  <form
                    className="teacher-buttons"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const value = edit.value.trim();
                      if (edit.kind === "name") change(parent.id, { name: value });
                      else
                        change(parent.id, { password: value }, (p) =>
                          showReady({ name: p.name, email: p.email, password: value }),
                        );
                    }}
                  >
                    <input
                      type="text"
                      aria-label={edit.kind === "name" ? "家長姓名" : "新密碼"}
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      minLength={edit.kind === "password" ? 8 : 1}
                      maxLength={edit.kind === "password" ? 72 : 40}
                      value={edit.value}
                      onChange={(e) => setEdit({ ...edit, value: e.target.value })}
                      required
                    />
                    <button type="submit" className="button" disabled={busy}>
                      {edit.kind === "name" ? "儲存姓名" : "換成這組密碼"}
                    </button>
                    <button type="button" className="button light" onClick={() => setEdit(null)}>
                      取消
                    </button>
                  </form>
                ) : (
                  <div className="teacher-buttons">
                    <button
                      type="button"
                      className="button light"
                      onClick={() => setEdit({ id: parent.id, kind: "name", value: parent.name })}
                    >
                      改姓名
                    </button>
                    <button
                      type="button"
                      className="button light"
                      onClick={() => setEdit({ id: parent.id, kind: "password", value: newPassword() })}
                    >
                      換密碼
                    </button>
                    <button
                      type="button"
                      className="button light"
                      disabled={busy}
                      onClick={() => change(parent.id, { disabled: !parent.disabled })}
                    >
                      {parent.disabled ? "恢復使用" : "停用"}
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteShell>
  );
}
