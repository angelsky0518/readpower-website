import type { User } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { isTeacher, requireTeacher } from "@/lib/admin";

export const dynamic = "force-dynamic";

const reply = (body: object, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const toParent = (user: User) => ({
  id: user.id,
  name: String(user.app_metadata?.parent_name || user.user_metadata?.display_name || ""),
  email: user.email || "",
  createdAt: user.created_at,
  lastSignInAt: user.last_sign_in_at || null,
  disabled: !!user.banned_until && new Date(user.banned_until) > new Date(),
});

/** 姓名存兩份：app_metadata 家長改不了，給網站顯示；display_name 給 Supabase 的使用者清單顯示。 */
const nameData = (name: string) => ({
  app_metadata: { parent_name: name },
  user_metadata: { display_name: name },
});

const passwordError = (password: string) =>
  password.length < 8 || password.length > 72 ? "密碼要 8 個字以上" : "";

const saveError = (message: string, code?: string) => {
  if (code === "email_exists" || /already.*registered/i.test(message)) return "這個 Email 已經開通過了";
  if (code === "weak_password") return "密碼太簡單，請換一組";
  if (code === "email_address_invalid" || code === "validation_failed") return "Email 格式不對，請再檢查一次";
  return "沒有儲存成功，請再試一次";
};

export async function GET(request: Request) {
  const access = await requireTeacher(request);
  if ("error" in access) return reply({ error: access.error }, access.status);
  const users: User[] = [];
  for (let page = 1; page <= 50; page++) {
    const { data, error } = await access.admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return reply({ error: "讀不到家長清單，請再試一次" }, 502);
    users.push(...data.users);
    if (data.users.length < 200) break;
  }
  const parents = users.filter((user) => !isTeacher(user)).map(toParent);
  parents.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return reply({ parents });
}

export async function POST(request: Request) {
  const access = await requireTeacher(request);
  if ("error" in access) return reply({ error: access.error }, access.status);
  const body = await request.json().catch(() => ({}));
  const name = text(body?.name).slice(0, 40);
  const email = text(body?.email).toLowerCase();
  const password = text(body?.password);
  if (!name) return reply({ error: "請填寫家長姓名" }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ error: "Email 格式不對，請再檢查一次" }, 400);
  if (passwordError(password)) return reply({ error: passwordError(password) }, 400);
  const { data, error } = await access.admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    ...nameData(name),
  });
  if (error || !data.user) return reply({ error: saveError(error?.message || "", error?.code) }, 400);
  return reply({ parent: toParent(data.user) });
}

export async function PATCH(request: Request) {
  const access = await requireTeacher(request);
  if ("error" in access) return reply({ error: access.error }, access.status);
  const body = await request.json().catch(() => ({}));
  const id = text(body?.id);
  if (!/^[0-9a-f-]{36}$/i.test(id)) return reply({ error: "找不到這位家長" }, 400);
  const { data: found } = await access.admin.auth.admin.getUserById(id);
  if (!found?.user || isTeacher(found.user)) return reply({ error: "找不到這位家長" }, 404);

  const changes: Parameters<typeof access.admin.auth.admin.updateUserById>[1] = {};
  if (body.name !== undefined) {
    const name = text(body.name).slice(0, 40);
    if (!name) return reply({ error: "請填寫家長姓名" }, 400);
    Object.assign(changes, nameData(name));
  }
  if (body.password !== undefined) {
    const password = text(body.password);
    if (passwordError(password)) return reply({ error: passwordError(password) }, 400);
    changes.password = password;
  }
  if (typeof body.disabled === "boolean") changes.ban_duration = body.disabled ? "876000h" : "none";
  if (!Object.keys(changes).length) return reply({ error: "沒有要修改的內容" }, 400);

  const { data, error } = await access.admin.auth.admin.updateUserById(id, changes);
  if (error || !data.user) return reply({ error: saveError(error?.message || "", error?.code) }, 400);
  return reply({ parent: toParent(data.user) });
}
