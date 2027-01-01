/** 實體課程的常見問題。新竹課程頁和常見問題頁共用。 */
export default function CourseFaq() {
  return (
    <>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>請假和補課規定</summary>
        <div style={{ paddingTop: "8px" }}>
          <ul style={{ margin: "0", paddingLeft: "20px" }}>
            <li>一期 10 堂，可請假 2 次；請假不補課、不退費</li>
            <li>請假 1–2 次：費用抵扣下一期</li>
            <li>超過 2 次：超出部分不退費、不補課、不抵扣</li>
            <li>國定假日、颱風假、老師事假：課程順延一週</li>
            <li>臨時請假請於上課前 12 小時告知</li>
            <li>孩子有感冒症狀，請幫孩子請假</li>
            <li>每節是獨立主題，請假一堂不影響整體學習</li>
          </ul>
        </div>
      </details>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>為什麼不提供補課制度？</summary>
        <div style={{ paddingTop: "8px" }}>
          補課容易讓人覺得缺席沒關係。讀力閱讀重視規律學習與深度體驗：小班每堂都珍貴、凝聚力來自規律出席、思考力需要穩定節奏。
        </div>
      </details>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>大班是否可以報名？</summary>
        <div style={{ paddingTop: "8px" }}>
          目前招收小一到小六。大班孩子即使能順利朗讀，還不太能真正理解文章，建議先親子共讀繪本，小一再來更合適。
        </div>
      </details>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>
          孩子的程度和年級不同，可以調整班別嗎？
        </summary>
        <div style={{ paddingTop: "8px" }}>
          可以。原則上依年級分班，如果低年級的孩子程度比較好，或高年級的孩子想先打好基礎，都可以先和老師商量，再決定分班。老師也會參考閱讀能力測驗的結果。
        </div>
      </details>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>和學校課綱有關嗎？</summary>
        <div style={{ paddingTop: "8px" }}>
          教材著重國學經典、世界名著，和課綱沒有直接關係。培養思考力、表達力、批判思考，讓孩子真的懂為什麼、表達更有邏輯、敢問問題、主動思考。成績不一定直接影響，但學習興趣和理解深度會明顯提升。
        </div>
      </details>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>臨時插班會跟不上嗎？</summary>
        <div style={{ paddingTop: "8px" }}>不會。每節都是獨立主題，隨時加入都可以。</div>
      </details>
      <details style={{ borderBottom: "1px solid #B7CAE3", padding: "14px 0" }}>
        <summary style={{ fontWeight: "700", cursor: "pointer" }}>課前需要買書或教材嗎？</summary>
        <div style={{ paddingTop: "8px" }}>
          不需要。老師自編講義包含在學費內；市售閱讀評量依孩子程度選購，需額外收費。評量的練習與討論是課程的一部分。
        </div>
      </details>
    </>
  );
}
