import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Agentation } from "agentation";
import { StoreProvider } from "@/context/store-context";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PageTransition } from "@/components/motion/page-transition";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MiniBagDrawer } from "@/components/cart/mini-bag-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { ToastContainer } from "@/components/ui/toast";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TARAM — Contemporary Indian Fashion, Tailoring & Lifestyle",
  description:
    "Discover TARAM: an established Indian fashion and lifestyle house curating architectural tailoring, handloom sarees, handcrafted leather footwear, horology, and botanical apothecary.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <MotionProvider>
          <StoreProvider>
            <Header />
            <main className="flex-1 flex flex-col">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <MiniBagDrawer />
            <QuickViewModal />
            <ToastContainer />
          </StoreProvider>
        </MotionProvider>
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
