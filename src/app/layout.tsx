import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HaHong — ค้นหาห้องเรียน RMUTI",
  description: "หาห้องเรียนและตึก มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${notoSansThai.variable} h-full antialiased`}>
      <body className="min-h-full bg-surface text-ink font-sans">
        <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-bg">
          {children}
        </div>
      </body>
    </html>
  );
}
