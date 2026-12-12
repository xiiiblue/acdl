import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bluexiii.com/acdl/"),
  title: { default: "ACDL｜Agent协同研发体系", template: "%s｜ACDL" },
  description: "和Agent一起，从需求到交付。用12章手册和3篇附录学会分工、验证和交接。",
  icons: { icon: "/acdl/favicon.svg" },
  openGraph: {
    title: "ACDL｜Agent协同研发体系",
    description: "从需求、设计、并行开发到验证和正式版本，系统理解ACDL。",
    images: ["https://www.bluexiii.com/acdl/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ACDL｜Agent协同研发体系",
    description: "从需求、设计、并行开发到验证和正式版本，系统理解ACDL。",
    images: ["https://www.bluexiii.com/acdl/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('acdl-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}})()` }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">跳到主要内容</a>
        {children}
        <SiteFooter />
        <Script
          src="https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"
          strategy="afterInteractive"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          type="module"
          data-cf-beacon='{"token":"c1eb9e467bf94854a861cd5b98f19230"}'
        />
      </body>
    </html>
  );
}
