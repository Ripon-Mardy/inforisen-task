import Accordion, { type QA } from "./Accordion";
import Arrow from "./Arrow";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

const FAQS: QA[] = [
  {
    q: "What is an SMM panel?",
    a: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    q: "Is my account safe? Do you need my password?",
    a: "Yes, your account is safe. We never ask for your password or bank details — every service only needs a public link or username. All payments run through verified gateways like Pay Station and EPS.",
  },
  {
    q: "How fast does delivery start?",
    a: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, and you can track live progress from your dashboard.",
  },
  {
    q: "Do you offer refills?",
    a: "Yes. Services marked with refill are covered for the stated period. If counts drop, request a refill from your order history in one click.",
  },
  {
    q: "Can I get a refund?",
    a: "Every order is covered. If an order fails, delivers partially, or runs into a payment issue, the amount is credited back to your panel balance within 12 hours.",
  },
  {
    q: "What is drip feed delivery?",
    a: "Drip feed splits a large order into smaller batches delivered over time, so growth looks natural and avoids sudden spikes. Larger orders use it by default.",
  },
  {
    q: "What is the minimum order?",
    a: "Services start at just $0.01 with a minimum order of 100 units, so you can test any service without overspending.",
  },
];

export default function Faq() {
  return (
    <section className="relative overflow-hidden py-16 lg:pt-20 lg:pb-[167px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 rotate-180 bg-[url(/img/faq/bg.webp)] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="flex flex-col items-center gap-8 lg:w-[520px] lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[520px]"
            tag="Frequently Asked Question"
            title={
              <span className="capitalize">
                <span className="text-brand">Most asked questions</span> <br className="hidden lg:block" />
                on our SMM Panel
              </span>
            }
          >
            <p className="lg:max-w-[280px]">
              See our replies to some of the most asked questions about SMM panels.
            </p>
          </SectionHeading>
          <Reveal delay={0.1}>
            <a href="#" className="btn-primary group">
              Contact Us
              <Arrow />
            </a>
          </Reveal>
        </div>

        <div className="w-full lg:max-w-[685px]">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
