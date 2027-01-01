import type { Metadata } from "next";
import Link from "next/link";
import HsinchuPlace from "@/components/HsinchuPlace";
import TaichungPlace from "@/components/TaichungPlace";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "上課地點｜讀力閱讀",
  description: "新竹教室和台中過年三日班的上課地址與走法。",
};

export default function LocationsPage() {
  return (
    <SiteShell active="/locations">
      <main className="page">
        <div className="content">
          <h1 className="title">上課地點</h1>
          <h2 className="place">新竹正式課程</h2>
          <HsinchuPlace />
          <p>
            <Link href="/courses/hsinchu">看新竹課程</Link>
          </p>
          <h2 className="place">台中過年三日班</h2>
          <TaichungPlace />
          <p>
            <Link href="/courses/taichung">看台中過年班</Link>
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
