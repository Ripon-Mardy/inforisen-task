import Affiliate from "@/components/Affiliate";
import Benefit from "@/components/Benefit";
import Blogs from "@/components/Blogs";
import Counter from "@/components/Counter";
import Countries from "@/components/Countries";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import GlobalGrowth from "@/components/GlobalGrowth";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowToUse from "@/components/HowToUse";
import KeyFeatures from "@/components/KeyFeatures";
import KeyPower from "@/components/KeyPower";
import PaymentMethods from "@/components/PaymentMethods";
import Payments from "@/components/Payments";
import Services from "@/components/Services";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";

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
