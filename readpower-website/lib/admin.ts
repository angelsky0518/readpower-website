import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

/**
 * 只能在伺服器使用（app/api 裡）。兩個設定放在 Vercel 的 Environment Variables，不可以寫進程式：
 * SUPABASE_SECRET_KEY：Supabase 的 secret key。TEACHER_EMAIL：老師登入用的 Email。
 */
const options = { auth: { persistSession: false, autoRefreshToken: false } };

export const isTeacher = (user: User) => {
  const teacher = (process.env.TEACHER_EMAIL || "").trim().toLowerCase();
  return !!teacher && !!user.email_confirmed_at && (user.email || "").toLowerCase() === teacher;
};

/** 確認是老師本人登入，才回傳可以管理帳號的連線。 */
export async function requireTeacher(
  request: Request,
): Promise<{ admin: SupabaseClient } | { status: number; error: string }> {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret || !process.env.TEACHER_EMAIL) return { status: 503, error: "這個頁面還沒有設定完成" };
  const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return { status: 401, error: "請先登入" };
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, secret, options);
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return { status: 401, error: "登入已經過期，請重新登入" };
  if (!isTeacher(data.user)) return { status: 403, error: "這個帳號不是老師帳號" };
  return { admin };
}
