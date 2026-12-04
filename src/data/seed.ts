// ข้อมูลเริ่มต้นของ HaHong: อาคาร 34 + ห้อง 34-707
// ใช้ในขั้น 1–2 ก่อนมีฐานข้อมูล และใช้ย้ายเข้า Supabase ในขั้น 5
// โครงตรงกับ docs/data-model.md (ชื่อฟิลด์เป็น camelCase ฝั่ง TypeScript)
// ห้ามแก้ข้อมูลในไฟล์นี้ถ้าไม่ได้สั่ง

export type Side = "A" | "B";

/** พิกัดเป็นสัดส่วน 0–1 ของกรอบรูป 350:380 → [x จากซ้าย, y จากบน] */
export type Point = [number, number];

export type Marker =
  /** เส้นทางบนพื้น จุดแรกใกล้ผู้ใช้ จุดสุดท้ายเป็นหัวลูกศร (อย่างน้อย 2 จุด) */
  | { type: "path"; pts: Point[] }
  /** วงกลม r = สัดส่วนของความกว้างกรอบ · blue ใช้บนแผนผังเท่านั้น */
  | { type: "circle"; x: number; y: number; r: number; tone?: "orange" | "blue" };

export type Step = {
  id: string;
  position: number;
  /** path ของรูป (ตอนนี้อยู่ใน public/) · null = ยังไม่ได้ถ่าย */
  image: string | null;
  alt: string;
  /** ป้ายมุมขวาบนของรูป */
  tag: string;
  /** ทางร่วมใช้ {ห้อง} {ชั้น} ได้ */
  title: string;
  detail: string;
  /** null = ยังไม่ได้วาด */
  marker: Marker | null;
  /** true เฉพาะขั้นลานกลาง: แสดงป้าย B (ซ้าย) / A (ขวา) */
  sideBadges?: boolean;
};

export type Building = { id: string; name: string; fullName: string };

export type Room = {
  id: string; // ใช้ใน URL /room/34-707 และแทน {ห้อง}
  buildingId: string;
  number: string; // เลขห้องอย่างเดียว ใช้ค้นหา
  name: string;
  side: Side; // ใช้เลือกทางร่วม
  floor: number; // แทน {ชั้น}
  aliases: string[];
  published: boolean;
};

export type FixedRoute = { buildingId: string; side: Side; steps: Step[] };

const img = (file: string) => `/images/707/${file}`;

// ───────────────────────── อาคาร ─────────────────────────
export const buildings: Building[] = [
  { id: "34", name: "อาคาร 34", fullName: "อาคารปฏิบัติการคณะวิทยาศาสตร์และศิลปศาสตร์" },
];

// ───────────────────── ทางร่วมของอาคาร ─────────────────────
const map: Step = {
  id: "f34-map",
  position: 1,
  image: img("01-map.jpg"),
  alt: "แผนผังมหาวิทยาลัย วงสีฟ้าที่อาคาร 34",
  tag: "แผนผัง",
  title: "เดินไปที่อาคาร 34",
  detail: "จุดเริ่ม: ประตูหน้ามหาวิทยาลัย เดินไปอาคารปฏิบัติการคณะวิทยาศาสตร์และศิลปศาสตร์ ตามวงสีฟ้าบนแผนผัง",
  marker: { type: "circle", x: 0.48, y: 0.155, r: 0.063, tone: "blue" },
};

const front: Step = {
  id: "f34-front",
  position: 2,
  image: img("02-building34.jpg"),
  alt: "อาคาร 34 ตึกคู่ 34A และ 34B มีสะพานเชื่อมตรงกลาง",
  tag: "หน้าอาคาร 34",
  title: "นี่คืออาคาร 34",
  detail: "ตึกคู่ 34A และ 34B มีสะพานเชื่อมตรงกลาง เดินเข้าไประหว่างสองตึก",
  marker: { type: "path", pts: [[0.66, 0.97], [0.58, 0.78], [0.52, 0.62], [0.5, 0.52]] },
};

export const fixedRoutes: FixedRoute[] = [
  {
    buildingId: "34",
    side: "A",
    steps: [
      { ...map, id: "f34a-1" },
      { ...front, id: "f34a-2" },
      {
        id: "f34a-3",
        position: 3,
        image: img("03-courtyard.jpg"),
        alt: "ลานกลางระหว่างอาคาร 34B (ซ้าย) และ 34A (ขวา)",
        tag: "ลานกลาง",
        title: "ห้อง {ห้อง} อยู่ฝั่ง A",
        detail: "อาคาร B อยู่ซ้ายมือ อาคาร A อยู่ขวามือ เดินไปฝั่ง A ทางขวามือ",
        marker: { type: "path", pts: [[0.44, 0.97], [0.52, 0.8], [0.64, 0.68], [0.76, 0.62]] },
        sideBadges: true,
      },
      {
        id: "f34a-4",
        position: 4,
        image: img("a1-sign-a.jpg"),
        alt: "ป้ายตัว A และสำนักงานคณบดี",
        tag: "ป้ายอาคาร A",
        title: "ไปที่ฝั่งอาคาร A",
        detail: "จุดสังเกต: ป้ายตัว A และสำนักงานคณบดี เดินเข้าทางเดินข้างป้าย",
        marker: { type: "path", pts: [[0.9, 0.97], [0.84, 0.78], [0.74, 0.62], [0.58, 0.52]] },
      },
      {
        id: "f34a-5",
        position: 5,
        image: img("a2-lift-a.jpg"),
        alt: "ป้ายคณะ และโถงลิฟต์หลังประตูกระจกซ้ายมือ",
        tag: "ลิฟต์/บันได",
        title: "ขึ้นลิฟต์หรือบันไดไปชั้น {ชั้น}",
        detail: "ลิฟต์อยู่หลังประตูกระจกบานแรกซ้ายมือ ใต้ป้ายคณะวิทยาศาสตร์และศิลปศาสตร์ บันไดอยู่ใกล้ลิฟต์ ขึ้นทางไหนก็ออกมาที่โถงเดียวกัน",
        marker: { type: "path", pts: [[0.52, 0.97], [0.46, 0.8], [0.32, 0.69], [0.14, 0.64]] },
      },
    ],
  },
  {
    buildingId: "34",
    side: "B",
    steps: [
      { ...map, id: "f34b-1" },
      { ...front, id: "f34b-2" },
      {
        id: "f34b-3",
        position: 3,
        image: img("03-courtyard.jpg"),
        alt: "ลานกลางระหว่างอาคาร 34B (ซ้าย) และ 34A (ขวา)",
        tag: "ลานกลาง",
        title: "ห้อง {ห้อง} อยู่ฝั่ง B",
        detail: "อาคาร B อยู่ซ้ายมือ อาคาร A อยู่ขวามือ เดินไปฝั่ง B ทางซ้ายมือ",
        marker: { type: "path", pts: [[0.56, 0.97], [0.48, 0.8], [0.36, 0.68], [0.24, 0.62]] },
        sideBadges: true,
      },
      {
        id: "f34b-4",
        position: 4,
        image: img("b1-sign-b.jpg"),
        alt: "ทางเดินข้างป้ายตัว B ชั้นล่าง",
        tag: "ป้ายอาคาร B",
        title: "ไปที่ฝั่งอาคาร B",
        detail: "จุดสังเกต: ป้ายตัว B บนผนัง เดินเข้าทางเดินข้างป้าย",
        marker: { type: "path", pts: [[0.62, 0.97], [0.54, 0.78], [0.47, 0.64], [0.44, 0.57]] },
      },
      {
        id: "f34b-5",
        position: 5,
        image: img("b2-lift-b.jpg"),
        alt: "ทางเดินใต้ป้ายคณะ ประตูกระจกอยู่ขวามือ",
        tag: "ลิฟต์/บันได",
        title: "ขึ้นลิฟต์หรือบันไดไปชั้น {ชั้น}",
        detail: "เดินลอดป้ายคณะวิทยาศาสตร์และศิลปศาสตร์ ลิฟต์อยู่หลังประตูกระจกขวามือ",
        marker: { type: "path", pts: [[0.38, 0.97], [0.44, 0.8], [0.58, 0.73], [0.78, 0.7]] },
      },
    ],
  },
];

// ───────────────────────── ห้อง ─────────────────────────
export const rooms: Room[] = [
  {
    id: "34-707",
    buildingId: "34",
    number: "707",
    name: "ห้องปฏิบัติการคอมพิวเตอร์ 3",
    side: "A",
    floor: 7,
    aliases: ["คอม 3", "แล็บคอม 3"],
    published: true,
  },
];

// ─────────────────── ขั้นของห้อง (เริ่มที่โถงหน้าลิฟต์) ───────────────────
export const roomSteps: Record<string, Step[]> = {
  "34-707": [
    {
      id: "r707-1",
      position: 1,
      image: img("a3-floor7-a.jpg"),
      alt: "โถงหน้าลิฟต์ชั้น 7 ป้ายเทคโนโลยีโลจิสติกส์",
      tag: "ชั้น 7",
      title: "ออกจากลิฟต์แล้วเลี้ยวขวามือ",
      detail: "จุดสังเกต: ป้ายเทคโนโลยีโลจิสติกส์ และป้ายห้องน้ำซ้ายมือ",
      marker: { type: "path", pts: [[0.34, 0.97], [0.44, 0.82], [0.64, 0.73], [0.86, 0.7]] },
    },
    {
      id: "r707-2",
      position: 2,
      image: img("a4-logistics.jpg"),
      alt: "ป้าย Logistics Technology และสะพานเชื่อม",
      tag: "ทางเดินชั้น 7",
      title: "เลี้ยวซ้ายมือที่ป้าย Logistics Technology",
      detail: "เลี้ยวซ้ายมือตรงป้าย ถ้าเจอสะพานเชื่อมแปลว่ามาผิดทาง",
      marker: { type: "path", pts: [[0.62, 0.97], [0.56, 0.8], [0.42, 0.68], [0.24, 0.64]] },
    },
    {
      id: "r707-3",
      position: 3,
      image: img("90-pass-705.jpg"),
      alt: "ทางเดินผ่านห้อง 34-705",
      tag: "ผ่านห้อง 705",
      title: "เดินผ่านห้อง 34-705",
      detail: "ห้องพักอาจารย์ 34-705 อยู่ซ้ายมือ ห้อง 34-707 อยู่ถัดไปไม่ไกล",
      marker: { type: "path", pts: [[0.5, 0.97], [0.58, 0.8], [0.64, 0.66], [0.66, 0.6]] },
    },
    {
      id: "r707-4",
      position: 4,
      image: img("99-room-707.jpg"),
      alt: "หน้าห้อง 707 ห้องปฏิบัติการคอมพิวเตอร์ 3",
      tag: "หน้าห้อง",
      title: "ถึงห้อง 34-707 แล้ว",
      detail: "ห้องปฏิบัติการคอมพิวเตอร์ 3 ดูป้าย 707 เหนือประตู",
      marker: { type: "circle", x: 0.5, y: 0.235, r: 0.1, tone: "orange" },
    },
  ],
};
