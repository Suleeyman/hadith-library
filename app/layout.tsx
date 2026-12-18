import SupportKofi from "@/components/ui/SupportKofi";
import { defaultLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { Manrope, Noto_Naskh_Arabic, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const ui = Manrope({
  variable: "--font-ui",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const arabic = Noto_Naskh_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hadiths Library",
  description: "A multilingual, reading-first hadith experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={defaultLocale}
      className={`${serif.variable} ${ui.variable} ${arabic.variable} h-full antialiased`}
      data-theme="winter"
    >
      <head>
        {process.env.NODE_ENV === "production" && (
          <>
            <script
              defer
              src="https://cloud.umami.is/script.js"
              data-website-id="cda9281c-338f-43df-a55f-1c625290a53f"
            ></script>
            {/* Load Ko-fi script */}
            {/* <KofiWidget /> */}
            {/* Meta Google AdSense */}
            <meta name="google-adsense-account" content="ca-pub-4018133747045428"></meta>
            {/* Script Google Automatic Ad Position */}
            <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4018133747045428" crossOrigin="anonymous"></script>
          </>
        )}
      </head>
      <body className="min-h-full">
        <SupportKofi />
        {children}
      </body>
    </html>
  );
}
