import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portion Track — Track Portions, Not Calories",
  description:
    "Simple meal portion tracking without calorie counting. Now with GLP-1 Support. Available on iOS and Android.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        {/* Remove Netlify free-tier HUD / “Powered by Netlify” badge if injected. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function scrub(){document.querySelectorAll('script[src*="netlify"],iframe[src*="netlify"],[data-nf-variant],#netlify-watermark,.netlify-footer').forEach(function(el){el.remove();});document.querySelectorAll('a[href*="netlify.com"]').forEach(function(a){var t=(a.textContent||'').toLowerCase();if(t.indexOf('powered')!==-1||t.indexOf('netlify')!==-1){a.remove();}});}scrub();new MutationObserver(scrub).observe(document.documentElement,{childList:true,subtree:true});})();`,
          }}
        />
      </body>
    </html>
  );
}
