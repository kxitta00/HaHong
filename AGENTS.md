# HaHong — กติกากลางของโปรเจกต์ (AI ทุกตัวอ่านไฟล์นี้)

เว็บแอปนำทางหาห้องเรียนด้วยภาพจริง: พิมพ์เลขห้อง → เลือกห้อง → เดินตามรูปจริงทีละขั้น มีเส้นสีส้มบนพื้นบอกทาง จนถึงหน้าห้อง
ผู้ใช้หลักคือนักศึกษาปี 1 มทร.อีสาน ใช้บนมือถือ ตอนนี้ทำแค่อาคาร 34
นี่คือ **ตัวจริง** (เดโมเก่าอยู่ branch `demo` ห้ามแตะ)

## ทีม
| ใคร | หน้าที่ | ไฟล์กติกาเพิ่มเติม |
|---|---|---|
| เจ้าของโปรเจกต์ (คน) | เขียน state, logic, หลังบ้านเอง ตัดสินใจทุกอย่าง | — |
| Claude Code | หัวหน้าทีม: เขียนใบงาน รีวิว ติว | `CLAUDE.md` |
| Antigravity | เขียน component หน้าตาตามใบงาน | `GEMINI.md` |

ส่งงานกันผ่านใบงานใน `docs/tasks/` และ git เท่านั้น

## เจ้าของโปรเจกต์
- กำลังเรียน Next.js และงานหลังบ้าน ไม่เคยทำหลังบ้านมาก่อน
- React เขียนหน้าตาด้วย component, props, Tailwind ได้แล้ว แต่ยังไม่คล่อง `useState` / `useEffect`
- ตอบเป็นภาษาไทย อธิบายแบบมือใหม่

## เส้นแบ่งงาน (สำคัญที่สุด)
**AI เขียนได้:** component หน้าตา static ที่รับข้อมูลผ่าน props เท่านั้น · Tailwind · layout · responsive · shadcn/ui

**AI ห้ามเขียน** (เจ้าของโปรเจกต์ทำเอง):
- `useState`, `useEffect`, event handler, logic
  → ใน component ให้เว้นเป็น props ไว้ เช่น `onNext`, `onPrev`, `onTap(x, y)`
- `page.tsx` ที่ดึงข้อมูล · Supabase · Server Actions · Auth · Proxy (เดิมชื่อ Middleware) · RLS · Storage
- การเลือกว่าไฟล์ไหนเป็น Server หรือ Client Component
- ห้ามใส่ `"use client"` เองถ้าใบงานไม่ได้สั่ง

**ห้ามตัดสินใจแทนเจ้าของโปรเจกต์**
- จะปรับ เพิ่ม หรือลบอะไร ต้องถามก่อนทุกครั้ง แม้จะเล็ก หรือคิดว่าเป็นการแก้ให้ถูก
- เจอจุดที่ควรแก้นอกเหนือคำสั่ง → แจ้ง + เสนอวิธี แล้วรอคำตอบ ห้ามลงมือเอง

## Stack
Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui · Supabase · Vercel

## เอกสาร
| ไฟล์ | เนื้อหา |
|---|---|
| `docs/plan.md` | แผนขั้น 0–9 |
| `docs/design-rules.md` | สี ฟอนต์ ขนาด กติกา UX สเปก marker หน้าแอดมิน |
| `docs/design/` | ภาพหน้าจออ้างอิง (ข้อความกับภาพขัดกัน ให้ยึดภาพ แล้วบอก) |
| `docs/data-model.md` | โครงข้อมูล ตาราง การต่อเส้นทาง |
| `docs/tasks/` | ใบงาน |
| `src/data/seed.ts` | ข้อมูลอาคาร 34 + ห้อง 707 (ใช้ type จากไฟล์นี้) |
| `src/lib/floor-path.ts` | สูตรวาดเส้นบนพื้น ใช้ได้เลย ห้ามแก้ |

## กติกาโค้ด
- ห้ามแก้ `src/data/seed.ts`, `src/lib/floor-path.ts`, ไฟล์ใน `public/images/` ถ้าไม่ได้สั่ง
- ห้ามติดตั้ง library เพิ่มถ้าใบงานไม่ได้บอก
- ใช้ `<button>` / `<Link>` จริง · `aria-label` ให้ปุ่มที่มีแต่ไอคอน · `alt` ให้รูปทุกรูป
- กรอบรูปนำทางคงสัดส่วน **350:380** เสมอ
- ชื่อ component เป็นภาษาอังกฤษ ข้อความบนหน้าจอเป็นภาษาไทย

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
