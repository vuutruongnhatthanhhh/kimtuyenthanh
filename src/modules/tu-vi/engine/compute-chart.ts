import { BRANCH_ELEMENTS, BRANCHES, STEMS, mod, nameOf, nhiHop, polarityOf, tamHop, xungChieu } from "@/modules/lich/can-chi";
import { ENGINE_VERSION, SCHOOL, type BirthInput, type Chart, type Palace, type TransformId, type TraceStep } from "../domain/chart";
import { PALACE_IDS, PALACE_NAMES } from "../domain/palaces";
import { MAIN_STARS, starName } from "../domain/stars";
import { computeDateInfo } from "./date-info";
import { TU_HOA, cucOf, mainStars, menhPosition, minorStars, palaceStem, ringsAt, thanPosition, trietPositions, tuanPositions } from "./placement";

const HOA: TransformId[] = ["hoa-loc", "hoa-quyen", "hoa-khoa", "hoa-ky"];

export class MissingBirthHourError extends Error {}

/** Hàm thuần túy: cùng đầu vào và cùng phiên bản quy tắc luôn cho cùng kết quả. */
export function computeChart(input: BirthInput): Chart {
  const { clock, hourBranch, ...date } = computeDateInfo(input);
  if (hourBranch === undefined || !clock) throw new MissingBirthHourError("Cần giờ sinh để lập lá số.");

  const { lunar, pillars } = date;
  const { stem, branch } = pillars.year;
  const calcMonth = lunar.isLeapMonth && input.leapRule === "split-15" && lunar.day > 15 ? (lunar.month % 12) + 1 : lunar.month;
  const isYang = polarityOf(stem) === "duong";
  const isMale = input.gender === "nam";
  const forward = isYang === isMale;
  const menh = menhPosition(calcMonth, hourBranch);
  const than = thanPosition(calcMonth, hourBranch);
  const cuc = cucOf(stem, menh);

  const main = mainStars(cuc.number, lunar.day);
  const minor = minorStars({ yearStem: stem, yearBranch: branch, month: calcMonth, day: lunar.day, hour: hourBranch, forward, menh, than });
  const positions: Record<string, number> = { ...main, ...minor };
  const tuan = tuanPositions(stem, branch);
  const triet = trietPositions(stem);
  const idAt = (b: number) => PALACE_IDS[mod(b - menh, 12)];

  const palaces: Palace[] = PALACE_IDS.map((id, i) => {
    const b = mod(menh + i, 12);
    const decadeStart = cuc.number + (forward ? i : mod(-i, 12)) * 10;
    return {
      id,
      name: PALACE_NAMES[id],
      branch: b,
      stem: palaceStem(stem, b),
      element: BRANCH_ELEMENTS[b],
      isBody: b === than,
      mainStars: MAIN_STARS.filter((s) => main[s] === b),
      minorStars: Object.keys(minor).filter((s) => minor[s] === b),
      transforms: TU_HOA[stem].flatMap((star, k) => (positions[star] === b ? [{ id: HOA[k], star }] : [])),
      rings: ringsAt(stem, branch, cuc.number, forward, b),
      tuan: tuan.includes(b),
      triet: triet.includes(b),
      decade: [decadeStart, decadeStart + 9],
      relations: {
        tamHop: tamHop(b).map(idAt),
        xungChieu: idAt(xungChieu(b)),
        nhiHop: idAt(nhiHop(b)),
        giap: [idAt(mod(b - 1, 12)), idAt(mod(b + 1, 12))],
      },
    };
  });

  const variants: string[] = [];
  if (branch % 4 === 1) variants.push("Tuổi Tỵ, Dậu, Sửu: Hỏa Tinh và Linh Tinh có hai cách khởi cung. Lá số này khởi Hỏa tại Mão, Linh tại Tuất; cách còn lại đảo hai cung khởi.");
  if (stem === 4) variants.push("Tuổi Mậu: Hóa Khoa đặt tại Hữu Bật. Có nguồn đặt tại Thái Dương.");
  if (stem === 6) variants.push("Tuổi Canh: Hóa Khoa đặt tại Thái Âm, Hóa Kỵ tại Thiên Đồng. Có phái đặt Khoa tại Thiên Đồng và Kỵ tại Thái Âm hoặc Thiên Tướng.");
  if (stem === 6 || stem === 7) variants.push("Tuổi Canh, Tân: Thiên Khôi đặt tại Ngọ, Thiên Việt tại Dần. Riêng tuổi Canh có phái đặt tại Sửu và Mùi.");
  if (stem === 8) variants.push("Tuổi Nhâm: Hóa Khoa đặt tại Tả Phù. Có nguồn đặt tại Thiên Phủ.");
  if (lunar.isLeapMonth) variants.push(`Sinh tháng ${lunar.month} nhuận: lá số an theo tháng ${calcMonth}. Các phái xử lý tháng nhuận khác nhau.`);

  const thanPalace = idAt(than);
  const hhmm = `${String(clock.hour).padStart(2, "0")}:${String(clock.minute).padStart(2, "0")}`;
  const trace: TraceStep[] = [
    { ruleId: "cal.lunar", result: `Ngày ${lunar.day} tháng ${lunar.month}${lunar.isLeapMonth ? " nhuận" : ""} năm ${nameOf(pillars.year)}` },
    { ruleId: "cal.zi", result: input.hourMode === "clock" ? `${hhmm}, giờ ${BRANCHES[hourBranch]}` : `Giờ ${BRANCHES[hourBranch]}` },
    { ruleId: "cal.leap", result: `An sao theo tháng ${calcMonth}` },
    { ruleId: "cal.pillars", result: `Năm ${nameOf(pillars.year)}, tháng ${nameOf(pillars.month)}, ngày ${nameOf(pillars.day)}, giờ ${nameOf(pillars.hour!)}` },
    { ruleId: "cal.napam", result: date.napAm.name },
    { ruleId: "palace.menh", result: `Mệnh tại ${BRANCHES[menh]}` },
    { ruleId: "palace.than", result: `Thân tại ${BRANCHES[than]}, cư cung ${PALACE_NAMES[thanPalace]}` },
    { ruleId: "palace.stem", result: `Cung Mệnh mang can chi ${STEMS[palaceStem(stem, menh)]} ${BRANCHES[menh]}` },
    { ruleId: "palace.cuc", result: cuc.name },
    { ruleId: "star.tuvi", result: `Tử Vi tại ${BRANCHES[main["tu-vi"]]}` },
    { ruleId: "star.thienphu", result: `Thiên Phủ tại ${BRANCHES[main["thien-phu"]]}` },
    { ruleId: "star.tuhoa", result: TU_HOA[stem].map((s, k) => `${starName(s)} ${starName(HOA[k])}`).join(", ") },
    { ruleId: "star.tuantriet", result: `Tuần tại ${tuan.map((x) => BRANCHES[x]).join(", ")}; Triệt tại ${triet.map((x) => BRANCHES[x]).join(", ")}` },
    { ruleId: "cycle.decade", result: `Khởi từ ${cuc.number} tuổi, đi ${forward ? "thuận" : "nghịch"}` },
  ];

  return {
    ...date,
    input,
    clock,
    hourBranch,
    calcMonth,
    yinYangGender: `${isYang ? "Dương" : "Âm"} ${isMale ? "Nam" : "Nữ"}`,
    forward,
    cuc,
    menhBranch: menh,
    thanBranch: than,
    thanPalace,
    palaces,
    trace,
    variants,
    school: SCHOOL,
    engineVersion: ENGINE_VERSION,
  };
}
