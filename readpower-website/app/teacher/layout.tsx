import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "家長帳號管理｜讀力閱讀",
  robots: { index: false, follow: false },
};

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return children;
}
