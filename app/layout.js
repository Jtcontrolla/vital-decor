import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/layout/UIProvider";
import TopNav from "@/components/layout/TopNav";
import Sidebar, { MobileDock } from "@/components/layout/Sidebar";
import SearchModal from "@/components/layout/SearchModal";
import Footer from "@/components/layout/Footer";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sans", display: "swap" });

export const metadata = {
  title: { default: "Vital Decor DC — Luxury Interior Design & Architecture", template: "%s · Vital Decor DC" },
  description:
    "Vital Decor DC creates extraordinary residential and commercial interiors that combine timeless elegance, thoughtful functionality and modern living.",
};

export const viewport = { themeColor: "#1A1410" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ivory focus:px-4 focus:py-2">
          Skip to content
        </a>
        <UIProvider>
          <TopNav />
          <Sidebar />
          <MobileDock />
          <SearchModal />
          <main id="main">{children}</main>
          <Footer />
        </UIProvider>
      </body>
    </html>
  );
}
