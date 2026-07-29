// D:\digitaizecraft\frontend\src\app\layout.jsx

import "./globals.css";

import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileMenu from "../components/layout/MobileMenu";
import QuoteModal from "../components/ui/QuoteModal";
import FloatingQuoteButton from "../components/ui/FloatingQuoteButton";
import StickyCTA from "../components/ui/StickyCTA";

import { getLocations } from "../lib/api/locations";
import { getServices } from "../lib/api/services";


export const dynamic = "force-dynamic";
export const revalidate = 0;


export const metadata = {
  title: "DigitaizeCraft",
  description: "DigitaizeCraft",
};


export default async function RootLayout({ children }) {

  const locations = await getLocations();
  const services = await getServices();


  console.log("LOCATIONS =", locations);
  console.log("SERVICES =", services);

  console.log("BEFORE NAVBAR SERVICES:", services);
  console.log("BEFORE NAVBAR LOCATIONS:", locations);


  return (
    <html lang="en">

      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-500 selection:text-white">

        <Header />

        <Navbar
          locations={locations || []}
          services={services || []}
        />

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