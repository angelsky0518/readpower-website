export type ClassSlot = {
  day: "一" | "二" | "三" | "四" | "五" | "六" | "日";
  period: "早上" | "下午" | "晚上";
  level: "初級" | "進階";
  time: string;
  /** 滿班改成 true，開放名額改成 false。課表和「還有名額」會一起更新。 */
  full: boolean;
};

/** 新竹課表。以 Notion「讀力閱讀 最新課表」標示的「(滿)」為準。 */
export const hsinchuClasses: ClassSlot[] = [
  { day: "二", period: "晚上", level: "初級", time: "18:30–20:00", full: true },
  { day: "三", period: "下午", level: "初級", time: "13:30–15:00", full: false },
  { day: "三", period: "下午", level: "進階", time: "15:30–17:00", full: false },
  { day: "三", period: "晚上", level: "進階", time: "18:30–20:00", full: false },
  { day: "四", period: "下午", level: "初級", time: "13:30–15:00", full: false },
  { day: "五", period: "下午", level: "初級", time: "13:30–15:00", full: false },
  { day: "五", period: "晚上", level: "初級", time: "18:40–20:10", full: true },
  { day: "六", period: "早上", level: "進階", time: "8:15–9:45", full: true },
  { day: "六", period: "早上", level: "初級", time: "10:00–11:30", full: true },
  { day: "六", period: "下午", level: "初級", time: "13:00–14:30", full: true },
  { day: "六", period: "下午", level: "進階", time: "15:00–16:30", full: true },
  { day: "六", period: "晚上", level: "初級", time: "18:00–19:30", full: false },
  { day: "日", period: "早上", level: "初級", time: "10:00–11:30", full: true },
];

export type CampGroup = {
  start: string;
  end: string;
  classes: {
    level: ClassSlot["level"];
    time: string;
    price: string;
    note?: string;
    /** 滿班改成 true，開放名額改成 false。 */
    full: boolean;
  }[];
};

/** 台中過年三日班。以 Notion 台中報名表說明文字的【滿班】為準。 */
export const taichungCamps: CampGroup[] = [
  {
    start: "2/1（一）",
    end: "2/3（三）",
    classes: [
      { level: "初級", time: "10:00–12:00", price: "$3,000", full: true },
      { level: "進階", time: "14:00–16:00", price: "$3,600", full: false },
      { level: "初級", time: "18:00–20:00", price: "$3,000", full: false },
    ],
  },
  {
    start: "2/8（一）",
    end: "2/10（三）",
    classes: [
      { level: "進階", time: "10:00–12:00", price: "$3,600", full: false },
      { level: "初級", time: "14:00–16:00", price: "$3,000", full: true },
    ],
  },
  {
    start: "2/11（四）",
    end: "2/13（六）",
    classes: [
      { level: "初級", time: "14:00–16:00", price: "$3,000", note: "只收一、二年級", full: false },
    ],
  },
];
