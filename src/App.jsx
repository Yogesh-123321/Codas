import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/sections/Hero";
import MetricsStrip from "@/components/sections/MetricsStrip";
import About from "@/components/sections/About";
import Platform from "@/components/sections/Platform";
import Manufacturing from "@/components/sections/Manufacturing";
import Products from "@/components/sections/Products";
import Workflow from "@/components/sections/Workflow";
import Sectors from "@/components/sections/Sectors";
import GnssPrecision from "@/components/sections/GnssPrecision";
import EventShowcase from "@/components/sections/EventShowcase";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <MetricsStrip />
        <About />
        <Products />
        <Platform />
        <Manufacturing />
        <Workflow />
        <Sectors />
        <GnssPrecision />
        <EventShowcase />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}