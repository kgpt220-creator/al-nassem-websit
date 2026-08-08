import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { HowWeWork } from "@/components/HowWeWork";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CEO } from "@/components/CEO";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <HowWeWork />
        <Stats />
        <About />
        <Testimonials />
        <FAQ />
        <CEO />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
