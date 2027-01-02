import type { Metadata } from "next";
import About from "@/components/About";
import { IG_URL, LINE_URL } from "@/lib/links";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "聯繫資訊｜讀力閱讀",
  description: "用 LINE、Email 或社群聯繫讀力閱讀的 Reese 老師。",
};

export default function ContactPage() {
  return (
    <SiteShell active="/contact">
      <main className="page">
        <div className="content">
          <h1 className="title">聯繫資訊</h1>
          <p>課程、報名或教材有問題，最快的方式是用官方 LINE 問老師。</p>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="button">
            加入官方 LINE
          </a>
          <p>
            美國的家長，也可以用{" "}
            <a href={IG_URL} target="_blank" rel="noopener noreferrer">
              Instagram 私訊
            </a>
            和老師聯絡。
          </p>
          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:readpower.edu@gmail.com">readpower.edu@gmail.com</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href="https://www.instagram.com/readpoweredu" target="_blank" rel="noopener noreferrer">
                  @readpoweredu
                </a>
              </dd>
            </div>
            <div>
              <dt>Threads</dt>
              <dd>
                <a href="https://www.threads.com/@readpoweredu" target="_blank" rel="noopener noreferrer">
                  @readpoweredu
                </a>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <a
                  href="https://www.facebook.com/share/1CyN2M722t/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  讀力閱讀粉絲專頁
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <About />
      </main>
    </SiteShell>
  );
}
