import { dmy, relationshipLabel, summaryOf, timeText, type Profile } from "../domain/profile";

/** Dòng ngày sinh đã nhập, kèm ngày dương lịch nếu nhập theo âm lịch. */
export function BirthLine({ p }: { p: Profile }) {
  const time = timeText(p);
  return (
    <span>
      {p.gender === "nam" ? "Nam" : "Nữ"}, sinh {dmy(p.input)} {p.calendar === "lunar" ? `âm lịch${p.input.isLeapMonth ? " (tháng nhuận)" : ""}, tức ${dmy(p.solar)} dương lịch` : "dương lịch"}
      {time ? `, lúc ${time}` : ", chưa có giờ sinh"}
      {p.placeName ? `, tại ${p.placeName}` : ""}
    </span>
  );
}

export function SummaryChips({ p }: { p: Profile }) {
  const s = summaryOf(p);
  const items = [
    ["Tuổi", s.canChi],
    ["Mệnh", s.napAm],
    ["Cung phi", s.kua],
    ["Con số chủ đạo", String(s.lifePath)],
  ];
  return (
    <dl className="flex flex-wrap gap-2">
      {items.map(([k, v]) => (
        <div key={k} className="rounded-sm border border-line/70 bg-deep/40 px-3 py-1.5 text-sm">
          <dt className="inline text-muted">{k}: </dt>
          <dd className="inline text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export const RelationTag = ({ p }: { p: Profile }) => {
  const label = relationshipLabel(p.relationship);
  return label ? <span className="rounded-sm bg-gold/15 px-2 py-0.5 text-xs font-medium text-gold-soft">{label}</span> : null;
};
