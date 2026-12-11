import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { Hero, GlobalGrowth, Counter } from "@/components/sections/Hero";
import { Services, HowToUse } from "@/components/sections/Services";
import { PaymentMethods, Payments } from "@/components/sections/Payments";
import { KeyFeatures, KeyPower, Benefit, WhyChoose } from "@/components/sections/Features";
import { Story, Affiliate } from "@/components/sections/Story";
import { Testimonials, Countries } from "@/components/sections/Testimonials";
import { Faq, Blogs } from "@/components/sections/Faq";

const Gap = () => <div aria-hidden className="h-20 lg:h-[150px]" />;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <GlobalGrowth />
        <Counter />
        <Services />
        <HowToUse />
        <PaymentMethods />
        <Gap />
        <KeyFeatures />
        <Story />
        <KeyPower />
        <Benefit />
        <Affiliate />
        <WhyChoose />
        <KeyFeatures />
        <Testimonials />
        <Gap />
        <Countries />
        <Faq />
        <Blogs />
        <Payments />
      </main>
      <Footer />
    </>
  );
}
