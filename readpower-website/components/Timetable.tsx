import type { ClassSlot } from "@/lib/schedule";

const days = ["一", "二", "三", "四", "五", "六", "日"] as const;
const periods = ["早上", "下午", "晚上"] as const;
const grades = { 初級: "小一～小三", 進階: "小四～小六" };
const hearts = { 初級: "🧡", 進階: "💙" };
const levelClass = { 初級: "level-1", 進階: "level-2" };

/** 先列出還有名額的時段，再放完整課表。 */
export default function Timetable({ classes }: { classes: ClassSlot[] }) {
  const open = classes.filter((slot) => !slot.full);
  return (
    <>
      <h3 className="open-title">還有名額的時段</h3>
      {open.length > 0 ? (
        <ul className="open-list">
          {open.map((slot) => (
            <li key={slot.day + slot.time} className={levelClass[slot.level]}>
              <b>
                週{slot.day} {slot.time}
              </b>
              <span>
                {hearts[slot.level]} {slot.level}班<span className="nowrap">（{grades[slot.level]}）</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p>目前都滿班了，可以用 LINE 問老師候補。</p>
      )}
      <p>名額隨時會變動，報名前請先和老師確認。</p>

      <h3 className="open-title">完整課表</h3>
      <div className="table-scroll">
        <table className="timetable">
          <thead>
            <tr>
              <th scope="col">星期</th>
              {periods.map((period) => (
                <th key={period} scope="col">
                  {period}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day}>
                <th scope="row">{day}</th>
                {periods.map((period) => {
                  const slots = classes.filter((slot) => slot.day === day && slot.period === period);
                  return (
                    <td key={period}>
                      {slots.length === 0 && "－"}
                      {slots.map((slot) => (
                        <div
                          key={slot.time}
                          className={slot.full ? "slot full" : `slot ${levelClass[slot.level]}`}
                        >
                          <b>
                            {hearts[slot.level]} {slot.level}
                          </b>{" "}
                          <span>{slot.time}</span> {slot.full && <span className="tag">滿班</span>}
                        </div>
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
