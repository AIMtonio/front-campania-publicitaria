import { AcademicBanner } from "@/components/AcademicBanner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Proposals } from "@/components/Proposals";
import { Gallery } from "@/components/Gallery";
import { Videos } from "@/components/Videos";
import { ElectionDay } from "@/components/ElectionDay";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AcademicBanner />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Proposals />
        <Gallery />
        <Videos />
        <ElectionDay />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
