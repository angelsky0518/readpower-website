/** 首頁的家長回饋。截圖已遮住姓名和頭像，新增時也要先遮好。前三張直接顯示，其他收合。 */
type Item = [title: string, alt: string, width: number, height: number];

const items: Item[] = [
  [
    "回家會主動發問",
    "另外想跟您分享一下，孩子最近幾次上完課都很開心，回家看書時也會主動發問書中詞語的意思，最近看他在寫數學時看錯題意的機率減少很多。真的很謝謝老師的用心引導",
    1000,
    643,
  ],
  [
    "看書看到捨不得睡覺",
    "很快入門，也很快入魔！晚上看書停不下來，捨不得睡覺。催他去睡覺，回我說：「不能讓我好好看書嗎？」（一點都不像他說的話）",
    1000,
    796,
  ],
  [
    "願意每天讀一篇短文",
    "最近願意一天看一篇小短文練習，說這樣之後才看得懂長一點的文章，讀繪本故事也流暢多了，謝謝老師協助",
    1000,
    323,
  ],
  ["閱讀課千萬不能請假", "大實話，孩子說媽媽閱讀課千萬不能幫我請假，也不要排出去玩", 1000, 323],
  ["在課堂上得到成就感", "好的真是太感動了，他最近進步很多，感覺在老師這邊得到很多成就感！", 1000, 313],
  ["更勇於表達", "我一直希望他們能勇於表達，真的進步很多", 1000, 207],
  [
    "真希望每天都來上課",
    "謝謝老師的引導，如果有什麼需要改進的地方，再麻煩老師告知！他剛剛說真希望每天都來上這堂課",
    1000,
    531,
  ],
  [
    "連爸媽都長知識",
    "講義超用心！連我都長知識了。真的是讓爸媽重讀小學，現在小朋友好幸福，資源很豐富。今天非常有效率的學了好多",
    804,
    556,
  ],
  [
    "想上 100 堂、1000 堂",
    "孩子很喜歡，謝謝妳。我跟他說一期 10 堂課，他說只能上 10 堂就不能再上囉？他要上 100 堂、1000 堂",
    804,
    310,
  ],
];

const Card = ({ item: [title, alt, width, height], index }: { item: Item; index: number }) => (
  <figure>
    <figcaption>{title}</figcaption>
    <img
      src={`/images/feedback-${index + 1}.jpg`}
      alt={`家長訊息：${alt}`}
      width={width}
      height={height}
      loading="lazy"
    />
  </figure>
);

export default function Feedback() {
  return (
    <section className="feedback">
      <div className="content">
        <h2 className="title">家長怎麼說</h2>
        <div className="feedback-list">
          {items.slice(0, 3).map((item, i) => (
            <Card key={item[0]} item={item} index={i} />
          ))}
        </div>
        <details>
          <summary>看更多家長訊息</summary>
          <div className="feedback-list">
            {items.slice(3).map((item, i) => (
              <Card key={item[0]} item={item} index={i + 3} />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
