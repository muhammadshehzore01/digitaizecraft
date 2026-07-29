import "./globals.css";

import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileMenu from "../components/layout/MobileMenu";
import QuoteModal from "../components/ui/QuoteModal";
import FloatingQuoteButton from "../components/ui/FloatingQuoteButton";
import StickyCTA from "../components/ui/StickyCTA";

export const metadata = {
  title: "DigitaizeCraft",
  description: "DigitaizeCraft",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-500 selection:text-white">
        <Header />

        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

        <FloatingQuoteButton />

        <StickyCTA />

        <QuoteModal />

        <MobileMenu />
      </body>
    </html>
  );
}
