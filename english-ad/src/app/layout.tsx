import type { Metadata } from "next";
import { Geist_Mono, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";

const arabicSans = Noto_Kufi_Arabic({
  variable: "--font-geist-sans",
  subsets: ["arabic", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "إتقان الإنجليزية | كورس احترافي للمتحدثين بالعربية",
  description:
    "رحلة مكثفة لتعلم اللغة الإنجليزية مع محتوى تفاعلي، جلسات مباشرة، وفيديو إعلاني يستعرض أقوى لحظات الكورس.",
  openGraph: {
    title: "إتقان الإنجليزية | كورس احترافي",
    description:
      "اكتشف تفاصيل الكورس من خلال فيديو إعلاني ملهم وابدأ مسارك نحو التحدث بثقة.",
    type: "website",
    url: "https://agentic-501e4dc7.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${arabicSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
