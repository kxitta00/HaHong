// ข้อมูลเดโม HaHong: ห้อง 34-707 (ภาพจริง ครบทั้งทางเข้าฝั่ง A และฝั่ง B)
// รูปทุกรูปอยู่ใน public/images/707/ ขนาด 700x760 (สัดส่วน 350:380 เท่ากับกรอบรูปในหน้านำทาง)

// x, y = ตำแหน่งจุดกึ่งกลางของ marker เป็น % ของกรอบรูป (0–100) วัดจากซ้ายและจากบน
export type Marker =
  // ลูกศรสีส้มขอบขาว กว้าง 23% ของกรอบรูป (ปรับได้ด้วย size) rotate เป็นองศา: 0 = ชี้ขวา, -90 = ชี้ขึ้น (เดินตรงไป), 180 = ชี้ซ้าย, 90 = ชี้ลง
  | { kind: "arrow"; x: number; y: number; rotate: number; size?: number }
  // วงกลมสีส้มขอบขาว (ใช้บนรูปถ่าย) size = เส้นผ่านศูนย์กลางเป็น % ของความกว้างกรอบรูป
  | { kind: "circle"; x: number; y: number; size: number }
  // วงแหวนสีฟ้าหลัก (ใช้บนแผนผังเท่านั้น เพราะแผนผังมีหมุดสีส้มอยู่แล้ว)
  | { kind: "ring"; x: number; y: number; size: number }
  // ป้ายวงกลมตัวอักษรวางบนรูป เช่น B ทางซ้าย A ทางขวา highlight = ป้ายฝั่งที่แนะนำ (พื้นฟ้าหลัก ตัวขาว)
  | { kind: "labels"; items: { text: string; x: number; y: number; highlight?: boolean }[] };

export type Step = {
  tag: string;    // ป้ายเล็กมุมขวาบนของรูป เช่น "ชั้น 7"
  title: string;  // คำบอกทาง ตัวใหญ่
  detail: string; // คำอธิบาย / จุดสังเกต
  image: string;
  alt: string;
  marker?: Marker | Marker[];
};

// ทางเข้าหนึ่งเส้น (เช่น ฝั่ง A / ฝั่ง B)
export type Route = {
  id: string;           // "A"
  label: string;        // "ฝั่ง A" (ตัวใหญ่บนปุ่ม)
  hint: string;         // "ห้องอยู่ฝั่งนี้ · แนะนำ" (ตัวเล็กบนปุ่ม)
  recommended?: boolean; // ปุ่มที่แนะนำเป็นปุ่มทึบสีฟ้าหลัก ปุ่มอื่นเป็นปุ่มขอบ
  steps: Step[];
};

export type Room = {
  id: string;           // ใช้ใน URL "34-707"
  number: string;       // "34-707" (ตรงกับป้ายหน้าห้อง)
  name?: string;        // ชื่อห้อง
  building: string;     // "อาคาร 34"
  buildingName: string;
  wing?: string;        // "ฝั่ง A" ห้องอยู่ฝั่งไหนของอาคาร
  floor: number;
  // ขั้นที่ทุกเส้นทางใช้ร่วมกัน ถ้ามี routes มากกว่า 1 เส้น ขั้นสุดท้ายของ approach คือขั้นให้เลือกทางเข้า
  approach: Step[];
  // ถ้ามีเส้นเดียว ให้ต่อขั้นไปเลย ไม่ต้องแสดงปุ่มเลือก
  routes: Route[];
};

const img = (f: string) => `/images/707/${f}`;

const pass705: Step = {
  tag: "ระเบียงชั้น 7",
  title: "เดินตรงไปตามระเบียง",
  detail: "ผ่านห้อง 34-705 (ห้องพักอาจารย์) ห้อง 707 อยู่ถัดไป",
  image: img("90-pass-705.jpg"),
  alt: "ระเบียงชั้น 7 ผ่านห้อง 34-705",
  marker: { kind: "arrow", x: 72, y: 73.7, rotate: -95 },
};

const room707: Step = {
  tag: "หน้าห้อง 707",
  title: "ถึงห้อง 34-707 แล้ว",
  detail: "ห้องปฏิบัติการคอมพิวเตอร์ 3 ดูป้าย 707 เหนือประตู",
  image: img("99-room-707.jpg"),
  alt: "หน้าห้อง 707 ห้องปฏิบัติการคอมพิวเตอร์ 3",
  marker: { kind: "circle", x: 50, y: 23.5, size: 20 },
};

export const rooms: Room[] = [
  {
    id: "34-707",
    number: "34-707",
    name: "ห้องปฏิบัติการคอมพิวเตอร์ 3",
    building: "อาคาร 34",
    buildingName: "อาคารปฏิบัติการคณะวิทยาศาสตร์และศิลปศาสตร์",
    wing: "ฝั่ง A",
    floor: 7,
    approach: [
      {
        tag: "แผนผังมหาวิทยาลัย",
        title: "เดินไปที่อาคาร 34",
        detail: "อาคารปฏิบัติการคณะวิทยาศาสตร์และศิลปศาสตร์ ดูวงสีฟ้าบนแผนผัง",
        image: img("01-map.jpg"),
        alt: "แผนผังมหาวิทยาลัย วงสีฟ้าที่อาคาร 34",
        marker: { kind: "ring", x: 48, y: 15.5, size: 12.6 },
      },
      {
        tag: "หน้าอาคาร 34",
        title: "นี่คืออาคาร 34",
        detail: "ตึกคู่ 34A และ 34B มีสะพานเชื่อมตรงกลาง เดินเข้าไประหว่างสองตึก",
        image: img("02-building34.jpg"),
        alt: "อาคาร 34 ตึกคู่ 34A และ 34B มีสะพานเชื่อมตรงกลาง",
        marker: { kind: "arrow", x: 50, y: 49, rotate: -90 },
      },
      {
        tag: "ลานกลาง",
        title: "เข้าลานกลาง แล้วเลือกทางเข้า",
        detail: "อาคาร B อยู่ทางซ้าย อาคาร A อยู่ทางขวา ห้อง 707 อยู่ฝั่ง A",
        image: img("03-courtyard.jpg"),
        alt: "ลานกลางระหว่างอาคาร 34B และ 34A",
        marker: [
          {
            kind: "labels",
            items: [
              { text: "B", x: 17.7, y: 46.8 },
              { text: "A", x: 82.3, y: 46.8, highlight: true },
            ],
          },
          { kind: "arrow", x: 32, y: 62, rotate: -85, size: 17 },
          { kind: "arrow", x: 64, y: 62, rotate: -90, size: 17 },
        ],
      },
    ],
    routes: [
      {
        id: "A",
        label: "ฝั่ง A",
        hint: "ห้องอยู่ฝั่งนี้ · แนะนำ",
        recommended: true,
        steps: [
          {
            tag: "ป้ายอาคาร A",
            title: "ไปที่ฝั่งอาคาร A",
            detail: "จุดสังเกต: ป้ายตัว A และสำนักงานคณบดี เดินเข้าทางเดินข้างป้าย",
            image: img("a1-sign-a.jpg"),
            alt: "ป้ายตัว A และสำนักงานคณบดี",
            marker: { kind: "arrow", x: 45, y: 52, rotate: -90 },
          },
          {
            tag: "ลิฟต์ฝั่ง A",
            title: "ลิฟต์อยู่ทางซ้ายมือ",
            detail: "เข้าประตูกระจกทางซ้ายใต้ป้ายคณะ แล้วขึ้นลิฟต์ไปชั้น 7",
            image: img("a2-lift-a.jpg"),
            alt: "ป้ายคณะ และโถงลิฟต์หลังประตูกระจกทางซ้าย",
            marker: { kind: "arrow", x: 36, y: 60, rotate: 180 },
          },
          {
            tag: "ชั้น 7",
            title: "ออกจากลิฟต์แล้วเลี้ยวขวา",
            detail: "จุดสังเกต: ป้ายเทคโนโลยีโลจิสติกส์ และป้ายห้องน้ำทางซ้าย",
            image: img("a3-floor7-a.jpg"),
            alt: "ชั้น 7 ป้ายเทคโนโลยีโลจิสติกส์",
            marker: { kind: "arrow", x: 70, y: 64, rotate: 0 },
          },
          {
            tag: "ทางเดินชั้น 7",
            title: "เลี้ยวซ้ายที่ป้าย Logistics Technology",
            detail: "เลี้ยวซ้ายตรงป้าย Logistics Technology ไม่ต้องข้ามสะพาน",
            image: img("a4-logistics.jpg"),
            alt: "ป้าย Logistics Technology และสะพานเชื่อม",
            marker: { kind: "arrow", x: 40, y: 57, rotate: 180 },
          },
          { ...pass705, title: "เดินผ่านห้อง 34-705", detail: "ห้อง 707 อยู่ถัดไปไม่ไกล" },
          room707,
        ],
      },
      {
        id: "B",
        label: "ฝั่ง B",
        hint: "ข้ามไปฝั่ง A",
        steps: [
          {
            tag: "อาคาร B",
            title: "ไปที่ฝั่งอาคาร B",
            detail: "จุดสังเกต: ป้ายตัว B บนผนัง เดินเข้าทางเดินข้างป้าย",
            image: img("b1-sign-b.jpg"),
            alt: "ทางเดินข้างป้ายตัว B ชั้นล่าง",
            marker: { kind: "arrow", x: 45, y: 61, rotate: -95 },
          },
          {
            tag: "ทางเข้าคณะ",
            title: "เลี้ยวขวาเข้าประตูกระจก",
            detail: "ใต้ป้ายคณะวิทยาศาสตร์และศิลปศาสตร์ เข้าประตูกระจกทางขวา แล้วขึ้นลิฟต์ไปชั้น 7",
            image: img("b2-lift-b.jpg"),
            alt: "ทางเดินใต้ป้ายคณะวิทยาศาสตร์และศิลปศาสตร์ ประตูกระจกอยู่ทางขวา",
            marker: { kind: "arrow", x: 72, y: 73, rotate: 0 },
          },
          {
            tag: "ชั้น 7",
            title: "ออกจากลิฟต์ที่ชั้น 7",
            detail: "จุดสังเกต: ป้ายสาขาวิชาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
            image: img("b3-floor7-ict.jpg"),
            alt: "ชั้น 7 ป้ายสาขาวิชาเทคโนโลยีสารสนเทศและการสื่อสาร",
            marker: [
              { kind: "circle", x: 77, y: 34, size: 22 },
              { kind: "arrow", x: 50, y: 62, rotate: 180, size: 25 },
            ],
          },
          {
            tag: "ทางเดินชั้น 7",
            title: "เดินไปตามทางเดิน",
            detail: 'จุดสังเกต: ป้าย "ห้องประชุม 701" ชี้ไปทางขวา',
            image: img("b4-walkway-701.jpg"),
            alt: "ทางเดินชั้น 7 มีป้ายห้องประชุม 701",
            marker: { kind: "arrow", x: 72, y: 70, rotate: -35 },
          },
          {
            tag: "หัวมุม",
            title: "เลี้ยวตรงหัวมุม",
            detail: "จุดสังเกต: ป้าย Logistics Technology ที่หน้าต่าง",
            image: img("b5-corner.jpg"),
            alt: "หัวมุมทางเดิน ป้าย Logistics Technology",
            marker: { kind: "arrow", x: 47, y: 61.4, rotate: -75 },
          },
          pass705,
          room707,
        ],
      },
    ],
  },
  // ห้องตัวอย่างสำหรับทดสอบหน้าผลค้นหา (ยังไม่มีเส้นทาง แสดงในผลค้นหาแต่กดแล้วขึ้น "ยังไม่มีเส้นทางสำหรับห้องนี้")
  { id: "34-701", number: "34-701", name: "ห้องประชุม", building: "อาคาร 34", buildingName: "อาคารปฏิบัติการคณะวิทยาศาสตร์และศิลปศาสตร์", floor: 7, approach: [], routes: [] },
  { id: "34-705", number: "34-705", name: "ห้องพักอาจารย์", building: "อาคาร 34", buildingName: "อาคารปฏิบัติการคณะวิทยาศาสตร์และศิลปศาสตร์", floor: 7, approach: [], routes: [] },
];

export function getRoom(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}

// ค้นจากเลขห้องแบบขึ้นต้นด้วยคำค้น ไม่สนช่องว่าง ใส่ "707" หรือ "34-707" ก็เจอ
export function searchRooms(q: string): Room[] {
  const k = q.trim().replace(/\s+/g, "");
  if (!k) return [];
  return rooms.filter((r) => r.number.startsWith(k) || r.number.split("-")[1]?.startsWith(k));
}

// รวมขั้นทั้งหมดของเส้นทางที่เลือก (ใช้หลังผู้ใช้เลือกฝั่งแล้ว)
export function stepsFor(room: Room, routeId?: string): Step[] {
  if (room.routes.length === 0) return room.approach;
  const route = room.routes.find((r) => r.id === routeId) ?? room.routes.find((r) => r.recommended) ?? room.routes[0];
  return [...room.approach, ...route.steps];
}
