# ชุดโลโก้ HaHong

แนวคิด: ประตู + ลูกศรพาเดินเข้าห้อง
สี: ฟ้าหลัก `#2F78C4` · ส้ม `#FF8A3D` · ขาว `#FFFFFF`

## ไฟล์และใช้ที่ไหน

| ไฟล์ | ใช้ที่ไหน |
|---|---|
| `hahong-icon.svg` / `hahong-icon-512.png` | ไอคอนหลัก (พื้นฟ้า มุมโค้ง) โปรไฟล์ สไลด์ |
| `hahong-icon-192.png` / `hahong-icon-512.png` | ไอคอนแอปบนมือถือ (manifest) |
| `hahong-icon-maskable.svg` / `hahong-icon-maskable-512.png` | ไอคอน Android ที่ระบบตัดเป็นวงกลมได้ |
| `hahong-icon-180.png` | ไอคอน iPhone (apple-touch-icon) |
| `favicon.ico`, `hahong-icon-32.png`, `hahong-icon-16.png` | ไอคอนแท็บเบราว์เซอร์ |
| `hahong-mark-blue.svg` / `.png` | สัญลักษณ์อย่างเดียว ไม่มีพื้น ใช้บนพื้นขาว |
| `hahong-mark-white.svg` / `.png` | สัญลักษณ์อย่างเดียว ใช้บนพื้นฟ้าหรือพื้นเข้ม |
| `hahong-logo-horizontal.svg` / `.png` | โลโก้เต็ม (สัญลักษณ์ + HaHong) บนพื้นขาว เช่น หัวเว็บ หน้าปกสไลด์ |
| `hahong-logo-horizontal-white.svg` / `.png` | โลโก้เต็ม บนพื้นเข้ม |
| `hahong-logo-preview.png` | ภาพรวมทั้งชุด |

ตัวอักษร HaHong ในไฟล์ SVG แปลงเป็นเส้นแล้ว เปิดที่ไหนก็หน้าตาเหมือนกัน ไม่ต้องลงฟอนต์

## ใส่ในโปรเจกต์ Next.js (App Router)

1. วาง `favicon.ico` ไว้ที่ `src/app/favicon.ico` (แทนของเดิม)
2. วาง `hahong-icon-180.png` เป็น `src/app/apple-icon.png`
3. วางไฟล์อื่นไว้ใน `public/logo/`
4. ใช้โลโก้ในหน้าเว็บ:

```tsx
import Image from "next/image";

<Image src="/logo/hahong-logo-horizontal.svg" alt="HaHong" width={160} height={44} priority />
```

## ข้อควรระวัง
- อย่ายืดหรือบีบสัดส่วน และอย่าเปลี่ยนสีนอกจาก 3 สีนี้
- เว้นที่ว่างรอบโลโก้อย่างน้อยเท่าความกว้างลูกศร
- โลโก้เต็มเล็กที่สุดไม่ควรกว้างน้อยกว่า 100 px ถ้าเล็กกว่านั้นให้ใช้ไอคอนแทน
