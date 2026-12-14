import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":true;document.documentElement.classList.toggle("dark",d);}catch(e){document.documentElement.classList.add("dark");}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://pashaq.ir"),
  title: {
    default: "پاشا قمی — هوش مصنوعی و محصول",
    template: "%s | پاشا قمی",
  },
  description:
    "پاشا قمی؛ ساخت محصولات هوش مصنوعی، ایجنت‌ها و زیرساخت ابری.",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://pashaq.ir",
    siteName: "پاشا قمی",
    title: "پاشا قمی — هوش مصنوعی و محصول",
    description: "ساخت محصولات هوش مصنوعی، ایجنت‌ها و زیرساخت ابری.",
  },
  twitter: {
    card: "summary_large_image",
    title: "پاشا قمی — هوش مصنوعی و محصول",
    description: "ساخت محصولات هوش مصنوعی، ایجنت‌ها و زیرساخت ابری.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          پرش به محتوا
        </a>
        {children}
      </body>
    </html>
  );
}
