import { Navbar } from "@/components/common/Navbar";
import Hero from "@/components/blocks/Hero";
import { Services } from "@/components/blocks/Service";
import { Cases } from "@/components/blocks/Cases";
import { Testimonials } from "@/components/blocks/Testimonials";
import { WhyChoose } from "@/components/blocks/WhyChoose";
import { FAQ } from "@/components/blocks/FAQ";
import { Cta } from "@/components/blocks/Cta";
import { Footer } from "@/components/blocks/Footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Cases />
      <Testimonials />
      <WhyChoose />
      <FAQ />
      <Cta />
      <Footer />
    </main>
  );
}
