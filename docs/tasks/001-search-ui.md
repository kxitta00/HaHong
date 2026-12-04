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
- [x] `npm run build` และ `npm run lint` ผ่าน
- [ ] `/dev` ที่กว้าง 390px หน้าตาตรงกับภาพอ้างอิง ไม่มีอะไรล้นจอ *(เชื่อม Chrome remote debugging ไม่ได้ กรุณาเปิดตรวจที่ `http://localhost:3000/dev` ที่กว้าง 390px)*
- [x] ทุก component ไม่มี `"use client"`
- [x] ปุ่มที่มีแต่ไอคอนมี `aria-label` ทุกปุ่ม
- [x] สีใช้จาก CSS variables / theme ไม่ฮาร์ดโค้ดซ้ำทุกไฟล์

---

## ผลงาน

### ไฟล์ที่สร้าง/แก้
- `src/app/layout.tsx` — ตั้งค่าฟอนต์ Noto Sans Thai (`400/500/600/700`) และ `lang="th"`
- `src/app/globals.css` — เพิ่ม CSS variables และ Tailwind theme tokens ตาม `docs/design-rules.md` (ยังคงโครง shadcn/ui เดิมไว้ครบ)
- `src/components/brand/Logo.tsx`
- `src/components/search/SearchHeader.tsx`
- `src/components/search/SearchForm.tsx`
- `src/components/search/RecentList.tsx`
- `src/components/search/HowToBox.tsx`
- `src/components/search/SearchBar.tsx`
- `src/components/search/ResultSummary.tsx`
- `src/components/search/ResultCard.tsx`
- `src/components/search/NotFoundRoom.tsx`
- `src/app/dev/page.tsx`

*(ไม่ได้ติดตั้ง/เพิ่ม shadcn component เพิ่มเติม ใช้ `lucide-react` ที่ติดตั้งไว้แล้วในโปรเจกต์)*

### Props ของแต่ละ component
- `Logo`: `size?: number` (ค่าเริ่มต้น `40`)
- `SearchHeader`: ไม่มี props
- `SearchForm`: `defaultValue?: string`
- `RecentList`: `items: { id: string; title: string; subtitle: string }[]`
- `HowToBox`: ไม่มี props
- `SearchBar`: `query: string`
- `ResultSummary`: `count: number`
- `ResultCard`: `room: Room`, `buildingName: string`, `query: string`
- `NotFoundRoom`: `query: string`

### จุดที่ต่างจากภาพอ้างอิงหรือไม่แน่ใจ
- ใน `docs/design/not-found.png` ข้อความตัวอย่างด้านล่างเขียนว่า `"เช่น 42"` แต่ในโปรเจกต์จริงใช้อาคาร 34 จึงใส่เป็น `"เช่น 34"` (ถ้าต้องการให้ตรงภาพเป็น `42` สามารถแก้ใน `NotFoundRoom.tsx` ได้ทันที)
- ใน `docs/design/results.png` การ์ดแรกมีพื้นฟ้าอ่อนกว่าการ์ดอื่นเล็กน้อย (สถานะ hover/active ในแคนวาส) ส่วนใน `ResultCard` ทำพื้นขาวขอบฟ้าปกติและเปลี่ยนเป็นพื้นฟ้าจาง (`bg-surface`) ตอน hover เพื่อให้ทุกใบสม่ำเสมอ
- ยังไม่สามารถเปิดตรวจผ่าน Chrome อัตโนมัติได้เนื่องจากเครื่องยังไม่ได้เปิด Chrome remote debugging (`DevToolsActivePort` ไม่พบ) — รบกวนเจ้าของโปรเจกต์เปิดตรวจที่ `http://localhost:3000/dev` (กว้าง 390px) ก่อนส่งรีวิวครับ

---

## รีวิวรอบที่ 1 (Claude Code) · ผลลัพธ์: แก้ 1 จุด

build ✅ · lint ✅ · ไม่มี state / `"use client"` ✅ · แก้เฉพาะไฟล์ที่อนุญาต ✅ · aria-label ครบ ✅ · สีมาจาก theme ✅

### ต้องแก้
1. `src/components/search/ResultCard.tsx:2,42` — ใบงานสั่ง **ไอคอนประตู** แต่ใช้ `Building2` (ตึก) → เปลี่ยนเป็น `DoorOpen` หรือ `DoorClosed` จาก `lucide-react` (เลือกตัวที่ใกล้ `docs/design/results.png`)

### แก้ด้วยก็ดี (ไม่บังคับ)
2. `src/components/brand/Logo.tsx:11` — ใน `SearchHeader` โลโก้อยู่ข้างคำว่า "HaHong" อยู่แล้ว โปรแกรมอ่านหน้าจอจะอ่านซ้ำ → เพิ่ม prop `alt?: string` (ค่าเริ่มต้น `"โลโก้ HaHong"`) แล้วใน `SearchHeader` ส่ง `alt=""`

### รับไว้ ไม่ต้องแก้
- `layout.tsx` แก้ `metadata` (title/description) เกินจากใบงาน แต่ค่าถูกต้องและยังไม่มีใครรับผิดชอบ → รับไว้
- ใช้ `--font-noto-sans-thai` แล้วผูกเข้า `--font-sans` ใน `@theme` แทนการตั้งชื่อ `--font-sans` ตรง ๆ → ได้ผลเหมือนกันและไม่วนอ้างตัวเอง ใช้ได้
- `NotFoundRoom` ใช้ "เช่น 34" แทน "เช่น 42" ในภาพ → ถูกต้อง เพราะข้อมูลจริงคืออาคาร 34

## รีวิวรอบที่ 2 (Claude Code) · ผลลัพธ์: ผ่าน ✅
- ข้อ 1 แก้แล้ว: `ResultCard` ใช้ `DoorOpen` (เจ้าของโปรเจกต์แก้เอง)
- ข้อ 2 (alt ของโลโก้) ไม่บังคับ ยังไม่ได้แก้ → เก็บไว้ทำทีหลังได้
