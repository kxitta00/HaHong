// สูตรวาด "เส้นทางบนพื้น" สำหรับ marker แบบ path
// คณิตศาสตร์ล้วน ไม่มี React ไม่มี state → ใช้ได้ทั้ง Server และ Client Component
//
// รับจุด [x, y] สัดส่วน 0–1 (จุดแรกใกล้ผู้ใช้ จุดสุดท้าย = หัวลูกศร)
// คืนค่า points ของ <polygon> 2 ชิ้น สำหรับ SVG viewBox="0 0 350 380"
//   body = ตัวเส้น (กว้างตอนต้น ค่อย ๆ แคบ เหมือนแปะกับพื้น)
//   head = หัวลูกศรสามเหลี่ยม
// วิธีวาดดู docs/design-rules.md หัวข้อ "Marker บนรูป"

export type Point = [number, number];

export const FRAME_W = 350;
export const FRAME_H = 380;

const WIDTH_NEAR = 30; // ความกว้างเส้นตอนต้น (หน่วยของ viewBox)
const WIDTH_FAR = 11; // ความกว้างเส้นตอนปลาย

export function floorPath(pts: Point[], W = FRAME_W, H = FRAME_H): { body: string; head: string } {
  const valid = pts.filter((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]));
  if (valid.length < 2) return { body: "", head: "" };

  const P = valid.map(([x, y]) => [x * W, y * H] as Point);

  // 1) ทำเส้นให้โค้งนุ่มผ่านทุกจุด (Catmull-Rom) โดยเติมจุดย่อยช่วงละ 10 จุด
  const S: Point[] = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)];
    const p1 = P[i];
    const p2 = P[i + 1];
    const p3 = P[Math.min(P.length - 1, i + 2)];
    for (let s = 0; s < 10; s++) {
      const t = s / 10;
      const t2 = t * t;
      const t3 = t2 * t;
      const c = (k: 0 | 1) =>
        0.5 *
        (2 * p1[k] +
          (-p0[k] + p2[k]) * t +
          (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
          (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      S.push([c(0), c(1)]);
    }
  }
  S.push(P[P.length - 1]);

  // 2) ระยะสะสมตามเส้น
  const L = [0];
  for (let j = 1; j < S.length; j++) {
    L.push(L[j - 1] + Math.hypot(S[j][0] - S[j - 1][0], S[j][1] - S[j - 1][1]));
  }
  const total = L[L.length - 1];

  // 3) เว้นปลายเส้นไว้ให้หัวลูกศร (หดตามความยาวเส้น กันเส้นสั้นมากพัง)
  const headLen = Math.min(WIDTH_FAR * 2.1, total * 0.6);
  const headW = WIDTH_FAR * 2.6;
  const stop = total - headLen;

  // 4) ดันขอบซ้าย/ขวาออกตั้งฉากกับทิศเส้น ความกว้างลดจากใกล้ไปไกล
  const left: Point[] = [];
  const right: Point[] = [];
  let last: Point = S[0];
  for (let k = 0; k < S.length; k++) {
    const a = S[Math.max(0, k - 1)];
    const b = S[Math.min(S.length - 1, k + 1)];
    let dx = b[0] - a[0];
    let dy = b[1] - a[1];
    const d = Math.hypot(dx, dy) || 1;
    dx /= d;
    dy /= d;

    let pt = S[k];
    const pastStop = k > 0 && L[k] > stop;
    if (pastStop) {
      const f = (stop - L[k - 1]) / (L[k] - L[k - 1] || 1);
      pt = [S[k - 1][0] + (S[k][0] - S[k - 1][0]) * f, S[k - 1][1] + (S[k][1] - S[k - 1][1]) * f];
    }
    const u = total ? Math.min(L[k], stop) / total : 0;
    const w = (WIDTH_NEAR + (WIDTH_FAR - WIDTH_NEAR) * u) / 2;
    left.push([pt[0] - dy * w, pt[1] + dx * w]);
    right.push([pt[0] + dy * w, pt[1] - dx * w]);
    last = pt;
    if (pastStop) break;
  }

  // 5) หัวลูกศร: ฐานที่จุดสิ้นสุดตัวเส้น ปลายแหลมที่จุดสุดท้าย
  const tip = S[S.length - 1];
  let hx = tip[0] - last[0];
  let hy = tip[1] - last[1];
  const hl = Math.hypot(hx, hy) || 1;
  hx /= hl;
  hy /= hl;
  const hw = headW / 2;
  const head: Point[] = [
    [last[0] - hy * hw, last[1] + hx * hw],
    tip,
    [last[0] + hy * hw, last[1] - hx * hw],
  ];

  const str = (arr: Point[]) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return { body: str([...left, ...right.reverse()]), head: str(head) };
}
