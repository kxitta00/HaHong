# ใบงาน 002 · กรอบหน้ามือถือ (MobilePage)

- **ขั้นในแผน:** ขั้น 1 (`docs/plan.md`)
- **ผู้ทำ:** Antigravity
- **branch:** `ui/002-mobile-page`

## เป้าหมาย
ทำ component กรอบหน้าที่ใช้ซ้ำได้ทุกหน้าของผู้ใช้ (`/`, `/search`, `/room/[id]`)
เจ้าของโปรเจกต์จะเอาไปห่อ component เองใน `page.tsx` โดยไม่ต้องจัด layout เอง

## ภาพอ้างอิง
- `docs/design/main.png` (หัวพื้นฟ้าจาง + เนื้อหาด้านล่าง)
- `docs/design/results.png`, `docs/design/not-found.png` (หน้าไม่มีหัวพื้นฟ้า)
- ขนาด: `docs/design-rules.md` หัวข้อ "ตัวอักษรและขนาด" (กว้างไม่เกิน 480px อยู่กลางจอ padding ข้าง 20px)

## ไฟล์ที่สร้าง/แก้ได้
- `src/components/layout/MobilePage.tsx`
- `src/app/dev/page.tsx` — เพิ่มส่วนแสดง `MobilePage` ต่อท้าย (ห้ามแก้ส่วนเดิม)
(ไฟล์อื่นห้ามแตะ รวมถึง `src/app/page.tsx` และ `src/components/search/*`)

## Component ที่ต้องมี

### `MobilePage`
- ไฟล์: `src/components/layout/MobilePage.tsx`
- props:
  - `children: React.ReactNode` — เนื้อหาหลักของหน้า
  - `top?: React.ReactNode` — เนื้อหาในแถบหัวพื้นฟ้าจาง (มุมล่างโค้ง) แบบใน `main.png` · ไม่ส่ง = ไม่มีแถบหัว
- หน้าตา:
  - พื้นหลังหน้าเป็นสีขาว · เต็มความสูงจอ
  - กรอบเนื้อหากว้างไม่เกิน 480px อยู่กลางจอ · padding ข้าง 20px
  - ระยะห่างระหว่างชิ้นที่ส่งเข้ามาใน `children` (และใน `top`) ให้ `MobilePage` เป็นคนจัด ตามภาพ
- ใช้ใน `page.tsx` แบบนี้ (เจ้าของโปรเจกต์เขียนเอง):
  ```tsx
  <MobilePage top={<><SearchHeader /><SearchForm /></>}>
    <HowToBox />
  </MobilePage>
  ```

### หน้า `/dev`
เพิ่ม 2 ตัวอย่างต่อท้าย (กรอบกว้าง 390px เหมือนส่วนอื่น):
1. `MobilePage` แบบมี `top` (`SearchHeader` + `SearchForm`) และ `children` = `HowToBox`
2. `MobilePage` แบบไม่มี `top` และ `children` = `SearchBar` + `ResultSummary` + `ResultCard` 1 ใบ

## ห้าม
- ห้าม `useState` / `useEffect` / fetch / `"use client"`
- ห้ามแก้ระยะห่าง (margin) ใน component เดิมของ `src/components/search/` ถ้าระยะไม่พอดี ให้จัดจาก `MobilePage` แล้วเขียนบอกในผลงาน

## เกณฑ์ผ่าน
- [ ] `npm run build` และ `npm run lint` ผ่าน
- [ ] `/dev` ที่กว้าง 390px ทั้ง 2 ตัวอย่างหน้าตาตรงภาพอ้างอิง ไม่มีอะไรล้นจอ
- [ ] ที่กว้าง 1280px กรอบเนื้อหาอยู่กลางจอ กว้างไม่เกิน 480px
- [ ] ไม่มี `"use client"`
- [ ] สีใช้จาก theme ใน `globals.css`

---
<!-- Antigravity เขียนหัวข้อ "ผลงาน" ต่อจากนี้ · Claude Code เขียน "รีวิวรอบที่ n" ต่อจากนี้ -->
