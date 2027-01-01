/** 台中上課地點。台中課程頁和上課地點頁共用。 */
export default function TaichungPlace() {
  return (
    <>
      <p>台中市西區精誠七街 4 號 1 樓</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <a
          target="_blank"
          rel="noopener"
          href="https://thehapp.com/space/428"
          style={{
            display: "inline-block",
            textDecoration: "none",
            border: "1.5px solid #52638E",
            borderRadius: "99px",
            padding: "12px 32px",
            fontWeight: "700",
            letterSpacing: ".04em",
            whiteSpace: "nowrap",
            background: "#fff",
            color: "#52638E",
          }}
        >
          看場地介紹
        </a>
        <a
          target="_blank"
          rel="noopener"
          href={
            "https://www.google.com/maps/search/?api=1&query=%E5%8F%B0%E4%B8%AD%E5%B8%82%E8%A5%BF%E5%8D%80%E7%B2%BE%E8%AA%A0%E4%B8%83%E8%A1%974%E8%99%9F"
          }
          style={{
            display: "inline-block",
            textDecoration: "none",
            border: "1.5px solid #52638E",
            borderRadius: "99px",
            padding: "12px 32px",
            fontWeight: "700",
            letterSpacing: ".04em",
            whiteSpace: "nowrap",
            background: "#fff",
            color: "#52638E",
          }}
        >
          打開 Google 地圖
        </a>
      </div>
    </>
  );
}
