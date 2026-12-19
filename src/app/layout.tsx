import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Serif_Display, Prata } from "next/font/google";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Footer } from "@/components/layout/footer";
import { SITE } from "@/config/site";
import { MetaPixel } from "@/components/tracking/meta-pixel";
import { BaziProvider } from "@/modules/bat-tu/components/bazi-context";
import { NumerologyProvider } from "@/modules/than-so-hoc/components/numerology-context";
import { CompatProvider } from "@/modules/tinh-duyen/components/compat-context";
import { AstroProvider } from "@/modules/chiem-tinh/components/astro-context";
import { ReadingProvider } from "@/modules/tu-vi/components/reading-context";
import { PrefillProvider } from "@/modules/ho-so/components/prefill-context";
import "./globals.css";

const display = Noto_Serif_Display({ subsets: ["vietnamese", "latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-noto-serif-display", display: "swap" });
// Chữ thương hiệu: serif cổ điển, nét rõ, đủ dấu tiếng Việt.
const brand = Prata({ subsets: ["vietnamese", "latin"], weight: "400", variable: "--font-prata", display: "swap" });
const sans = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "500", "600"], variable: "--font-be-vietnam", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} – ${SITE.slogan}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, locale: "vi_VN", type: "website", title: `${SITE.name} – ${SITE.slogan}`, description: SITE.description, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }] },
  twitter: { card: "summary_large_image", title: `${SITE.name} – ${SITE.slogan}`, description: SITE.description, images: ["/og-image.png"] },
  formatDetection: { telephone: false, email: false, address: false },
  // Mã xác minh Google Search Console (thẻ meta), đặt qua biến môi trường nếu dùng cách xác minh này.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};
export const viewport: Viewport = { themeColor: "#1c120d" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${sans.variable} ${brand.variable}`} data-scroll-behavior="smooth">
      <body>
        <ReadingProvider>
          <BaziProvider>
            <NumerologyProvider>
              <CompatProvider>
                <AstroProvider>
                  <PrefillProvider>
                    <AppShell footer={<Footer />}>{children}</AppShell>
                    <MetaPixel />
                  </PrefillProvider>
                </AstroProvider>
              </CompatProvider>
            </NumerologyProvider>
          </BaziProvider>
        </ReadingProvider>
      </body>
    </html>
  );
}
