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
- [x] `npm run build` และ `npm run lint` ผ่าน
- [ ] `/dev` ที่กว้าง 390px ทั้ง 2 ตัวอย่างหน้าตาตรงภาพอ้างอิง ไม่มีอะไรล้นจอ *(รบกวนเปิดตรวจที่ `http://localhost:3000/dev` ที่กว้าง 390px)*
- [ ] ที่กว้าง 1280px กรอบเนื้อหาอยู่กลางจอ กว้างไม่เกิน 480px *(รบกวนเปิดตรวจในเบราว์เซอร์)*
- [x] ไม่มี `"use client"`
- [x] สีใช้จาก theme ใน `globals.css`

---
<!-- Antigravity เขียนหัวข้อ "ผลงาน" ต่อจากนี้ · Claude Code เขียน "รีวิวรอบที่ n" ต่อจากนี้ -->

## ผลงาน

### ไฟล์ที่สร้าง/แก้
- `src/components/layout/MobilePage.tsx` — สร้าง component กรอบหน้ามือถือ `MobilePage` (พื้นขาว เต็มความสูงจอ `min-h-dvh`, กรอบเนื้อหากึ่งกลาง `max-w-[480px]`, padding ข้าง `20px`, แถบหัวพื้นฟ้าจาง `bg-surface` มุมล่างโค้ง `rounded-b-[28px]` เมื่อส่ง `top`)
- `src/app/dev/page.tsx` — เพิ่มตัวอย่าง `MobilePage` 2 แบบต่อท้าย (แบบมี `top` และแบบไม่มี `top`) โดยไม่แก้ส่วนเดิม

### Props ของแต่ละ component
- `MobilePage`:
  - `children: React.ReactNode`
  - `top?: React.ReactNode`

### จุดที่ต่างจากภาพอ้างอิงหรือไม่แน่ใจ
- ระยะห่างระหว่าง `SearchHeader` กับ `SearchForm` ภายใน `top` ใช้ `mt-5` เดิมที่มีอยู่ใน `SearchForm` อยู่แล้ว จึงไม่ได้ใส่ `gap` เพิ่มใน `top` เพื่อไม่ให้ระยะห่างกว้างเกินภาพ `main.png`
- ใน `main.png` กล่อง `HowToBox` ถูกดันลงด้านล่างสุดของจอ แต่ใน `MobilePage` ไม่ได้บังคับ `mt-auto` ที่ลูกตัวสุดท้ายเพื่อให้ใช้ซ้ำได้ยืดหยุ่นกับทุกหน้า (`/`, `/search`, `/room/[id]`) — ถ้าหน้า `/` ต้องการดัน `HowToBox` ชิดล่าง สามารถห่อด้วย `mt-auto` ใน `page.tsx` ได้
- เนื่องจากเครื่องยังไม่ได้เปิด Chrome remote debugging จึงยังไม่ได้เปิดตรวจในเบราว์เซอร์อัตโนมัติ รบกวนเจ้าของโปรเจกต์เปิดตรวจ `/dev` ที่ความกว้าง 390px และ 1280px ก่อน commit และส่งรีวิวครับ

## รีวิวรอบที่ 1 (Claude Code) · ผลลัพธ์: ผ่าน ✅
- แก้เฉพาะไฟล์ที่อนุญาต ✅ (`src/app/page.tsx` ใน diff เป็นของเจ้าของโปรเจกต์ ไม่ใช่ของใบงานนี้)
- props ตรงใบงาน ✅ · ไม่มี state / `"use client"` ✅ · build + lint ✅ · ไม่แก้ margin ใน component เดิม ✅
- เกณฑ์หน้าจอ 390px / 1280px: เจ้าของโปรเจกต์ตรวจเอง
- เรื่อง `HowToBox` ชิดล่าง: รับตามที่เสนอ ให้เจ้าของโปรเจกต์ตัดสินใจใน `page.tsx`
