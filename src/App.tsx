import { useState } from "react";
import type { Asset } from "./config";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServiceCards from "./components/ServiceCards";
import Process from "./components/Process";
import Reviews from "./components/Reviews";
import BookingFlow from "./components/BookingFlow";
import Footer from "./components/Footer";
import StickyBookBar from "./components/StickyBookBar";

export default function App() {
  const [preselect, setPreselect] = useState<Asset | null>(null);

  const chooseAsset = (a: Asset) => {
    setPreselect(a);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServiceCards onChoose={chooseAsset} />
        <Process />
        <Reviews />
        <BookingFlow preselect={preselect} />
      </main>
      <Footer />
      <StickyBookBar />
    </>
  );
}
