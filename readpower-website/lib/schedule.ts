export type ClassSlot = {
  day: "一" | "二" | "三" | "四" | "五" | "六" | "日";
  period: "早上" | "下午" | "晚上";
  level: "初級" | "進階";
  time: string;
  /** 滿班改成 true，開放名額改成 false。課表和「還有名額」會一起更新。 */
  full: boolean;
};

/** 新竹課表。以公開報名表標示的「已滿」為準。 */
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
  { day: "六", period: "晚上", level: "初級", time: "18:00–19:30", full: true },
  { day: "日", period: "早上", level: "初級", time: "10:00–11:30", full: true },
];
