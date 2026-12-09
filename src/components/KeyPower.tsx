"use client";

import { motion } from "motion/react";
import Arrow from "./Arrow";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

type Item = { title: string; body: string; icon: string; ext: "svg" | "webp"; box: [number, number, number, number] };

const ITEMS: Item[] = [
  {
    title: "High-Quality Engagements",
    icon: "high-quality-engagements",
    ext: "svg",
    box: [22, 22, 36, 36],
    body: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    title: "Wide Range of Services",
    icon: "wide-range-of-services",
    ext: "svg",
    box: [22, 22, 36, 36],
    body: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    title: "User-Friendly Dashboard",
    icon: "user-friendly-dashboard",
    ext: "svg",
    box: [22, 22, 36, 36],
    body: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
  },
  {
    title: "Cost-Effective SMM Services  (From $0.01)",
    icon: "cost-effective-smm-services",
    ext: "webp",
    box: [10, 10, 60, 60],
    body: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    title: "10+ methods Payment Systems",
    icon: "ten-methods-payment-system",
    ext: "webp",
    box: [3.5, 0, 73, 80],
    body: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    title: "Orders start in 1 minute",
    icon: "order-start-in-1-minute",
    ext: "webp",
    box: [10, 10, 60, 60],
    body: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    icon: "avg-response-under-5-minutes",
    ext: "webp",
    box: [15, 15, 50, 50],
    body: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    title: "Refund Opportunity",
    icon: "refund-opportunity",
    ext: "webp",
    box: [5, 5, 70, 70],
    body: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    title: "Country-Specific Services",
    icon: "country-specific-services",
    ext: "webp",
    box: [0, -5, 80, 90],
    body: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
];

const FILL_A = "linear-gradient(180deg, #010101 20.5%, #ff8a3d 293%)";
const FILL_B = "linear-gradient(180deg, #ff8a3d -191%, #010101 79.6%)";
const EDGE_A = "linear-gradient(180deg, #ff8a3d, #231f20)";
const EDGE_B = "linear-gradient(180deg, #231f20, #ff8a3d)";

export default function KeyPower() {
  return (
    <section className="relative overflow-hidden py-16 lg:pt-[34.5px] lg:pb-[34.5px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img           loading="lazy" src="/img/keypower/bg.webp"
          alt=""
          className="absolute top-[-200px] left-[calc(50%-1160px)] h-[1870px] w-[2320px] max-w-none"
        />
      </div>

      <div className="container-x relative flex flex-col items-center gap-12 lg:gap-[60px]">
        <SectionHeading
          tag="The key Power"
          title={
            <>
              Advantages of Using <span className="text-brand">Our Top SMM Panels Services</span>
            </>
          }
        >
          Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and
          <br className="hidden md:block" /> support that keeps your campaigns running without interruption.
        </SectionHeading>

        <div className="grid w-full grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3 lg:gap-x-[31px]">
          {ITEMS.map((it, i) => {
            const b = i % 2 === 1;
            return (
              <motion.article
                key={it.title}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
                className="gborder group relative rounded-[20px] p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(255,138,61,0.6)] lg:min-h-[370px]"
                style={{
                  ["--gb-fill" as string]: b ? FILL_B : FILL_A,
                  ["--gb" as string]: b ? EDGE_B : EDGE_A,
                }}
              >
                <div className="flex flex-col gap-8">
                  <div className="relative size-20 rounded-[12px] bg-white/[0.04] backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-[12px] p-px opacity-50 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
                      style={{ background: "linear-gradient(135deg, #ff8a3d, #000 50%, #ff8a3d)" }}
                    />
                    <img                       loading="lazy" src={`/img/keypower/${it.icon}.${it.ext}`}
                      alt=""
                      className="absolute max-w-none transition-transform duration-500 group-hover:scale-110"
                      style={{ left: it.box[0], top: it.box[1], width: it.box[2], height: it.box[3] }}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[20px] leading-[1.5] font-semibold whitespace-pre-wrap text-brand">
                      {it.title}
                    </h3>
                    <p className="text-[14px] leading-[1.5] font-medium text-body">{it.body}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <Reveal>
          <a href="#" className="btn-primary group">
            Buy Now
            <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
