"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/motion";
import Arrow from "@/components/sections/Arrow";
import Accordion, { type QA } from "@/components/sections/Accordion";

/* ───────── KeyFeatures ───────── */

const FEATURES = [
  {
    title: "API Integration",
    icon: { src: "api", w: 80, h: 80 },
    body: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    title: "Mass Order",
    icon: { src: "mass", w: 70, h: 70 },
    body: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    title: "Drip Feed System",
    icon: { src: "drip", w: 80, h: 71 },
    body: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
];

export function KeyFeatures() {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollable(max > 4);
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({
      left: dir * ((card?.offsetWidth ?? 300) + 31),
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden py-16 lg:pt-19.75 lg:pb-42.25">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-78.5 left-75 size-150 rounded-full bg-brand opacity-15 blur-[200px]" />
        <div className="absolute top-0 right-75 size-150 rounded-full bg-brand opacity-15 blur-[200px]" />
      </div>

      <div className="container-x relative flex flex-col items-center gap-12 lg:gap-15">
        <SectionHeading
          tag="Key Features"
          title={
            <>
              Key Features of <span className="text-brand">Our SMM Panel</span>
            </>
          }
        >
          From API integration to drip-feed control, every feature in our SMM
          panel is built to give
          <br className="hidden md:block" /> resellers, creators, and agencies
          full control over how their orders run.
        </SectionHeading>

        <div
          ref={track}
          className="-mx-5 flex w-[calc(100%+40px)] snap-x snap-mandatory gap-7.75 overflow-x-auto px-5 pb-2 scrollbar-none lg:mx-0 lg:w-full lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {FEATURES.map((f, i) => (
            <motion.article
              data-card
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.06,
              }}
              whileHover={{ y: -4 }}
              className="group relative w-[85%] max-w-111.5 shrink-0 snap-center rounded-[20px] border-4 border-line bg-ink p-8 shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow] duration-300 hover:border-brand/80 hover:shadow-[0_24px_60px_-20px_rgba(255,138,61,0.45)] sm:w-[60%] lg:w-auto lg:flex-1"
            >
              <div className="flex flex-col gap-8">
                <div className="relative flex size-20 items-center justify-center overflow-hidden rounded-2xl border-4 border-line bg-ink shadow-[inset_16px_12px_9px_2px_rgba(255,255,255,0.1)]">
                  <img
                    loading="lazy"
                    src={`/img/features/${f.icon.src}.webp`}
                    alt=""
                    width={f.icon.w}
                    height={f.icon.h}
                    className="max-w-none transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    style={{ width: f.icon.w, height: f.icon.h }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] leading-normal font-semibold text-brand">
                    {f.title}
                  </h3>
                  <p className="text-[14px] leading-normal font-medium text-body">
                    {f.body}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal className="flex items-center gap-6" y={10}>
          <button
            type="button"
            aria-label="Previous feature"
            onClick={() => go(-1)}
            className="flex size-3.5 items-center justify-center transition-transform hover:-translate-x-0.5 disabled:opacity-40"
            disabled={scrollable && progress <= 0.01}
          >
            <img
              loading="lazy"
              src="/img/icons/chev-left.svg"
              alt=""
              width={14}
              height={14}
            />
          </button>
          <div className="relative h-1 w-7.5 overflow-hidden rounded-full bg-brand/25">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-brand"
              animate={{
                width: scrollable
                  ? `${Math.max(progress, 0.15) * 100}%`
                  : "100%",
              }}
            />
          </div>
          <button
            type="button"
            aria-label="Next feature"
            onClick={() => go(1)}
            className="flex size-3.5 items-center justify-center transition-transform hover:translate-x-0.5 disabled:opacity-40"
            disabled={scrollable && progress >= 0.99}
          >
            <img
              loading="lazy"
              src="/img/icons/chev-right.svg"
              alt=""
              width={14}
              height={14}
            />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── KeyPower ───────── */

type Item = {
  title: string;
  body: string;
  icon: string;
  ext: "svg" | "webp";
  box: [number, number, number, number];
};

const POWER_ITEMS: Item[] = [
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

export function KeyPower() {
  return (
    <section className="relative overflow-hidden py-16 lg:pt-[34.5px] lg:pb-[34.5px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          loading="lazy"
          src="/img/keypower/bg.webp"
          alt=""
          className="absolute top-50 left-[calc(50%-1160px)] h-[1870px] w-[2320px] max-w-none"
        />
      </div>

      <div className="container-x relative flex flex-col items-center gap-12 lg:gap-15">
        <SectionHeading
          tag="The key Power"
          title={
            <>
              Advantages of Using{" "}
              <span className="text-brand">Our Top SMM Panels Services</span>
            </>
          }
        >
          Every order you place on our premium SMM panel comes backed by quality
          delivery, competitive pricing, and
          <br className="hidden md:block" /> support that keeps your campaigns
          running without interruption.
        </SectionHeading>

        <div className="grid w-full grid-cols-1 gap-7.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7.75">
          {POWER_ITEMS.map((it, i) => {
            const b = i % 2 === 1;
            return (
              <motion.article
                key={it.title}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: (i % 3) * 0.05,
                }}
                className="gborder group relative rounded-[20px] p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(255,138,61,0.6)] lg:min-h-92.5"
                style={{
                  ["--gb-fill" as string]: b ? FILL_B : FILL_A,
                  ["--gb" as string]: b ? EDGE_B : EDGE_A,
                }}
              >
                <div className="flex flex-col gap-8">
                  <div className="relative size-20 rounded-xl bg-white/4 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-xl p-px opacity-50 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
                      style={{
                        background:
                          "linear-gradient(135deg, #ff8a3d, #000 50%, #ff8a3d)",
                      }}
                    />
                    <img
                      loading="lazy"
                      src={`/img/keypower/${it.icon}.${it.ext}`}
                      alt=""
                      className="absolute max-w-none transition-transform duration-500 group-hover:scale-110"
                      style={{
                        left: it.box[0],
                        top: it.box[1],
                        width: it.box[2],
                        height: it.box[3],
                      }}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[20px] leading-normal font-semibold whitespace-pre-wrap text-brand">
                      {it.title}
                    </h3>
                    <p className="text-[14px] leading-normal font-medium text-body">
                      {it.body}
                    </p>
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

/* ───────── Benefit ───────── */

const BENEFIT_ITEMS: QA[] = [
  {
    q: "Digital Marketing Agencies",
    a: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    q: "E-commerce & Local Businesses",
    a: "Social proof sells. Boost followers, reviews engagement and page likes on the platforms your customers already use, so new visitors trust your store faster. Start small from $0.01 and scale only what converts.",
  },
  {
    q: "Influencers & Content Creators",
    a: "Get your content in front of more people with views, likes and followers that kick-start the algorithm. Drip-feed delivery keeps growth looking natural while you focus on creating.",
  },
  {
    q: "Musicians & Artists",
    a: "Grow plays, monthly listeners and followers on Spotify, SoundCloud and YouTube so your releases reach playlists, curators and new fans from day one.",
  },
  {
    q: "Startups & New Brands",
    a: "Launch with credibility. Build an audience across every major platform at wholesale prices, without hiring an agency or burning your early marketing budget.",
  },
  {
    q: "Non-Profits & Event Organisers",
    a: "Spread the word about causes and events faster. Boost reach, shares and RSVPs on Facebook, Instagram and X with affordable services that stretch every taka and dollar.",
  },
];

export function Benefit() {
  return (
    <section className="relative overflow-hidden py-16 lg:pt-[173.5px] lg:pb-[173.5px]">
      <motion.img
        loading="lazy"
        src="/img/benefit/waves.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-0 left-[calc(50%-1496px)] h-352.75 w-[2993px] max-w-none"
      />

      <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-7.5">
        <div className="flex flex-col items-center gap-8 lg:w-130 lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[520px]"
            tag="Who can benefit"
            title={
              <span className="capitalize">
                <span className="text-brand">Who Can Benefit</span> from{" "}
                <br className="hidden lg:block" />
                Our SMM Services?
              </span>
            }
          >
            <p className="lg:max-w-89.25">
              From solo creators to large agencies, our panel serves anyone who
              needs faster, more reliable social media growth at a price that
              makes sense for their budget.
            </p>
          </SectionHeading>
          <Reveal delay={0.1}>
            <a href="#" className="btn-primary group">
              Don&apos;t Wait
              <Arrow />
            </a>
          </Reveal>
        </div>

        <div className="w-full lg:max-w-171.25">
          <Accordion items={BENEFIT_ITEMS} />
        </div>
      </div>
    </section>
  );
}

/* ───────── WhyChoose ───────── */

const CARDS = [
  {
    name: "Google",
    logo: { src: "google", x: 107, y: 56, w: 233, h: 80 },
    streak: { src: "streak1", x: -157, y: 24, w: 419, h: 374 },
  },
  {
    name: "Trustpilot",
    logo: { src: "trustpilot", x: 90, y: 56, w: 268, h: 62 },
    streak: { src: "streak2", x: 160, y: 13, w: 128, h: 500 },
  },
  {
    name: "Facebook",
    logo: { src: "facebook", x: 100, y: 68, w: 248, h: 48 },
    streak: { src: "streak3", x: 185, y: 24, w: 419, h: 374 },
  },
];

const u = (n: number) => `calc(var(--u) * ${n})`;

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <img
        loading="lazy"
        src="/img/why/bg.webp"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />
      <div className="container-x relative flex flex-col items-center gap-12 lg:gap-15">
        <SectionHeading tag="Why Choose Us" title="Why Users Choose Us?" />

        <div className="grid w-full grid-cols-1 gap-7.5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              aria-label={`Rated 5 stars on ${c.name}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.06,
              }}
              whileHover={{ y: -4 }}
              className="gborder group relative mx-auto block aspect-447/245 w-full max-w-111.75 overflow-hidden rounded-[20px] backdrop-blur-[2px] @container [--u:calc(100cqw/447)]"
              style={{
                ["--gb-fill" as string]:
                  "linear-gradient(rgba(255,255,255,0.02), rgba(255,255,255,0.02))",
                ["--gb" as string]:
                  "linear-gradient(135deg, #fdf5a6, rgba(255,138,61,0) 50%, #ff8a3d)",
              }}
            >
              <span
                aria-hidden
                className="absolute inset-0 bg-[url(/img/ui/noise.webp)] bg-size-[200px_200px] opacity-[0.06] mix-blend-plus-lighter"
              />
              <img
                loading="lazy"
                src={`/img/why/${c.streak.src}.webp`}
                alt=""
                aria-hidden
                className="absolute max-w-none transition-transform duration-700 group-hover:translate-x-3"
                style={{
                  left: u(c.streak.x),
                  top: u(c.streak.y),
                  width: u(c.streak.w),
                  height: u(c.streak.h),
                }}
              />
              <img
                loading="lazy"
                src={`/img/why/${c.logo.src}.svg`}
                alt={c.name}
                className="absolute transition-transform duration-500 group-hover:scale-105"
                style={{
                  left: u(c.logo.x),
                  top: u(c.logo.y),
                  width: u(c.logo.w),
                  height: u(c.logo.h),
                }}
              />
              <motion.img
                loading="lazy"
                src="/img/why/stars.svg"
                alt="5 out of 5 stars"
                className="absolute"
                style={{
                  left: u(135.5),
                  top: u(148),
                  width: u(176),
                  height: u(32),
                }}
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.15,
                  ease: "easeOut",
                }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
