/** 新竹教室的地址和走法。新竹課程頁和上課地點頁共用。 */
export default function HsinchuPlace() {
  return (
    <>
      <h3
        style={{
          display: "table",
          margin: "0 0 12px",
          fontSize: "20px",
          lineHeight: "1.5",
          padding: "4px 16px",
          borderRadius: "10px",
          background: "#F6C9D5",
        }}
      >
        教室地址
      </h3>
      <p>
        新竹市東區關東路 310 號<br />
        新莊車站入口右邊，機車停車位走到底最右邊邊間，看到木門和很大落地窗就是囉～
      </p>
      <p>
        <a
          href="https://maps.app.goo.gl/g6dqhUyKJDpgRBXj7"
          target="_blank"
          rel="noopener"
          style={{ color: "#52638E", fontWeight: "700" }}
        >
          打開 Google 地圖
        </a>
      </p>
      <h3
        style={{
          display: "table",
          margin: "32px 0 12px",
          fontSize: "20px",
          lineHeight: "1.5",
          padding: "4px 16px",
          borderRadius: "10px",
          background: "#F6C9D5",
        }}
      >
        怎麼走到教室
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
          gap: "24px",
        }}
      >
        <figure style={{ margin: "0" }}>
          <img
            src="/images/way1.jpg"
            alt="關新路到底，看到新莊車站，右轉進機車停車場"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "4/3",
              objectFit: "contain",
              background: "#D4E6FC",
              borderRadius: "16px",
            }}
          />
          <figcaption>關新路到底，看到新莊車站，右轉進機車停車場</figcaption>
        </figure>
        <figure style={{ margin: "0" }}>
          <img
            src="/images/way2.jpg"
            alt="停車場走到底，最右邊那間（被植物遮住）"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "4/3",
              objectFit: "contain",
              background: "#D4E6FC",
              borderRadius: "16px",
            }}
          />
          <figcaption>停車場走到底，最右邊那間（被植物遮住）</figcaption>
        </figure>
        <figure style={{ margin: "0" }}>
          <img
            src="/images/way3.jpg"
            alt="鞋子放外面就能進來，室內有拖地"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "4/3",
              objectFit: "contain",
              background: "#D4E6FC",
              borderRadius: "16px",
            }}
          />
          <figcaption>鞋子放外面就能進來，室內有拖地</figcaption>
        </figure>
      </div>
    </>
  );
}
