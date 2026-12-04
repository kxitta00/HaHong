# ใบงาน 001 · พื้นฐานหน้าตา + component หน้าค้นหา

- **ขั้นในแผน:** ขั้น 1 (`docs/plan.md`)
- **ผู้ทำ:** Antigravity
- **branch:** `ui/001-search-ui`

## เป้าหมาย
ตั้งฟอนต์และสีของทั้งแอป แล้วทำ component หน้าตาของหน้าค้นหา ผลค้นหา และไม่พบห้อง
เจ้าของโปรเจกต์จะเอาไปประกอบเป็นหน้า `/`, `/search`, `/room/[id]` เองในขั้น 1
มีหน้า `/dev` ไว้ดู component ทั้งหมดด้วยข้อมูลตัวอย่าง

## ภาพอ้างอิง
- `docs/design/main.png`
- `docs/design/results.png`
- `docs/design/not-found.png`
- สี ฟอนต์ ขนาด: `docs/design-rules.md` หัวข้อ "สี", "ตัวอักษรและขนาด", "โลโก้", "หน้าผู้ใช้"

## ไฟล์ที่สร้าง/แก้ได้
- `src/app/layout.tsx` — ใส่ฟอนต์ Noto Sans Thai (`next/font/google`, 400/500/600/700) และ `lang="th"` เท่านั้น
  - ⚠️ ตั้ง `variable: "--font-sans"` (shadcn ใน `globals.css` อ่านตัวแปรชื่อนี้) แล้วลบ Geist ออก
- `src/app/globals.css` — shadcn ติดตั้งแล้ว (`init` ด้วย preset `base-nova`) ไฟล์นี้จึงมีตัวแปรของ shadcn อยู่
  - แก้ค่าใน `:root` ให้เป็นสีตาม design-rules เช่น `--primary` = ฟ้าหลัก, `--foreground` = ตัวหนังสือ, `--muted-foreground` = ตัวหนังสือรอง, `--border` / `--input` = เส้นขอบ, `--secondary` = ฟ้าจาง, `--accent` = ฟ้าพาสเทล
  - เพิ่มสีที่ shadcn ไม่มี (เช่น ฟ้าพาสเทล, ส้ม marker) เป็นตัวแปรใหม่ใน `@theme inline`
  - ลบบล็อก `.dark { … }` (แอปนี้ไม่มีโหมดมืด)
- `src/components/brand/Logo.tsx`
- `src/components/search/*`
- `src/app/dev/page.tsx` — หน้าแสดง component ด้วยข้อมูลตัวอย่าง (ข้อมูลเขียนตรงในไฟล์นี้)
- ไฟล์ที่ `npx shadcn@latest add` สร้าง ถ้าจำเป็น (ระบุในผลงานว่าเพิ่มตัวไหน) · ห้ามรัน `shadcn init` ซ้ำ
- ไอคอนใช้ `lucide-react` ได้ (ติดตั้งมากับ shadcn แล้ว)

## Component ที่ต้องมี

### `Logo`
- props: `size?: number` (ค่าเริ่มต้น 40)
- ใช้ `/brand/hahong-icon.svg`

### `SearchHeader`
- props: ไม่มี
- โลโก้ + "HaHong" + "หาห้องเรียนและตึกคณะมทร.อีสาน" + หัวข้อ 2 บรรทัด "พิมพ์เลขห้อง / แล้วเราพาไปถึงหน้าห้อง"

### `SearchForm`
- props: `defaultValue?: string`
- เป็น `<form action="/search" method="get">` ธรรมดา ช่องพิมพ์ `name="q"` + ปุ่ม "ค้นหา" (ไม่ต้องมี JavaScript)
- ป้าย "เลขห้อง" เหนือช่อง placeholder `34-707`
- ⚠️ กล่องช่องพิมพ์ต้องมี `min-w-0` ไม่งั้นดันปุ่มล้นจอ

### `RecentList`
- props: `items: { id: string; title: string; subtitle: string }[]`
- หัวข้อ "ค้นหาล่าสุด" + รายการที่กดได้ (`<Link href={"/room/" + id}>`) ไอคอนนาฬิกา ลูกศร ›
- `items` ว่าง → ไม่แสดงอะไรเลย (คืน `null`)

### `HowToBox`
- props: ไม่มี · กล่องเส้นประ "ใช้ยังไง" 3 ขั้น: พิมพ์เลขห้อง / เลือกห้อง / เดินตามรูป

### `SearchBar`
- props: `query: string` · ใช้ด้านบนหน้าผลค้นหา
- ปุ่ม ← (`<Link href="/">`, `aria-label="กลับหน้าแรก"`) + ช่องค้นหา (form GET `/search` เหมือน `SearchForm`) + ปุ่ม × (`<Link href="/">`, `aria-label="ล้างคำค้น"`)

### `ResultCard`
- props: `room: Room` (type จาก `src/data/seed.ts`), `buildingName: string`, `query: string`
- การ์ดขอบฟ้า: ไอคอนประตูในกล่องฟ้าพาสเทล + `room.id` ตัวใหญ่ + "{buildingName} · ชั้น {room.floor}" + ลูกศร ›
- ส่วนของ `room.id` ที่ตรงกับ `query` (ไม่สนตัวพิมพ์) เป็นสีฟ้าหลัก — การตัดสตริงเพื่อไฮไลต์ทำใน component ได้ (ไม่ใช่ state)
- ทั้งการ์ดเป็น `<Link href={"/room/" + room.id}>`

### `ResultSummary`
- props: `count: number` · "พบ {count} ห้อง · แตะห้องที่ต้องการ"

### `NotFoundRoom`
- props: `query: string`
- ไอคอนแว่นขยายในวงกลมฟ้าพาสเทล + "ไม่พบห้อง {query}" + คำแนะนำ 2 บรรทัด + ปุ่มใหญ่ "ค้นหาใหม่" (`<Link href="/">`)

### หน้า `/dev`
แสดงทุก component เรียงลงมา คั่นด้วยหัวข้อชื่อ component ใช้ข้อมูลตัวอย่าง:
- `RecentList` 2 รายการ และแบบ `items={[]}`
- `ResultCard` 3 ใบ (34-701, 34-705, 34-707) query `"34-7"`
- `NotFoundRoom` query `"9999"`
แต่ละส่วนอยู่ในกรอบกว้าง 390px เหมือนจอมือถือ

## ห้าม
- ห้าม `useState` / `useEffect` / fetch / `"use client"` / `localStorage`
- ห้ามสร้าง `src/app/page.tsx`, `src/app/search/`, `src/app/room/` (เจ้าของโปรเจกต์ทำเอง)
- ห้ามเขียนฟังก์ชันค้นหาห้อง

## เกณฑ์ผ่าน
- [ ] `npm run build` และ `npm run lint` ผ่าน
- [ ] `/dev` ที่กว้าง 390px หน้าตาตรงกับภาพอ้างอิง ไม่มีอะไรล้นจอ
- [ ] ทุก component ไม่มี `"use client"`
- [ ] ปุ่มที่มีแต่ไอคอนมี `aria-label` ทุกปุ่ม
- [ ] สีใช้จาก CSS variables / theme ไม่ฮาร์ดโค้ดซ้ำทุกไฟล์

---
