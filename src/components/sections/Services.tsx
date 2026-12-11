"use client";

import Image from "next/image";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import SectionHeading, { GlowLine } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/motion";
import Arrow from "@/components/sections/Arrow";

/* ───────── Services ───────── */

const u = (n: number) => `calc(var(--u) * ${n})`;

type Platform = {
  name: string;
  icon: string;
  overlay?: { src: string; size: number; x: number; y: number; bg?: string };
  zoom?: number;
};

const ROW1: Platform[] = [
  { name: "Facebook", icon: "facebook", zoom: 133.33 },
  { name: "Instagram", icon: "instagram" },
  { name: "YouTube", icon: "youtube" },
  { name: "LinkedIn", icon: "linkedin" },
  { name: "X (Twitter)", icon: "x" },
  { name: "TikTok", icon: "tiktok" },
];
const ROW2: Platform[] = [
  { name: "Telegram", icon: "telegram" },
  { name: "Spotify", icon: "spotify" },
  { name: "Sound Cloud", icon: "soundcloud" },
  { name: "Threads", icon: "threads" },
  { name: "Discord", icon: "discord" },
  {
    name: "Traffic",
    icon: "flickr",
    overlay: { src: "globe", size: 12, x: 6, y: 6, bg: "#d4d5d4" },
  },
  {
    name: "Shopee",
    icon: "reddit",
    zoom: 120,
    overlay: { src: "shopee", size: 10, x: 7, y: 8 },
  },
];

const COPY: Record<string, string> = {
  Facebook:
    "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
};
const copyFor = (name: string) =>
  COPY[name] ??
  `Grow on ${name} with real-looking followers, likes, views and engagement delivered fast and at wholesale prices. Every ${name} service is drip-feed ready, refill-protected and built on safe practices that keep your accounts secure while your audience grows.`;

function PlatformIcon({ p }: { p: Platform }) {
  const z = p.zoom ?? 125;
  const off = (100 - z) / 2;
  return (
    <span className="relative size-6 shrink-0">
      <span className="absolute inset-0 overflow-hidden">
        <img
          loading="lazy"
          src={`/img/platforms/${p.icon}.webp`}
          alt=""
          className="absolute max-w-none"
          style={{
            width: `${z}%`,
            height: `${z}%`,
            left: `${off}%`,
            top: `${off}%`,
          }}
        />
      </span>
      {p.overlay && (
        <span
          className="absolute overflow-hidden rounded-full"
          style={{
            left: p.overlay.x,
            top: p.overlay.y,
            width: p.overlay.size,
            height: p.overlay.size,
            background: p.overlay.bg,
          }}
        >
          <img
            loading="lazy"
            src={`/img/platforms/${p.overlay.src}.webp`}
            alt=""
            className="size-full scale-150 object-cover"
          />
        </span>
      )}
    </span>
  );
}

function Tab({
  p,
  active,
  onClick,
  wide,
}: {
  p: Platform;
  active: boolean;
  onClick: () => void;
  wide: boolean;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-semibold whitespace-nowrap text-snow transition-all duration-300 sm:h-14 sm:px-6 sm:text-[16px] ${
        wide ? "xl:w-55" : "xl:w-46.5"
      } ${
        active
          ? "border border-white shadow-[inset_0_1px_16px_#ffeddb,inset_0_1px_4px_#ffeddb,0_24px_16px_rgba(255,138,61,0.2)]"
          : "border border-[#fdf5a6] hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10"
      }`}
    >
      {active && (
        <motion.span
          layoutId="service-tab"
          className="absolute inset-0 z-0 rounded-[11px] bg-[linear-gradient(to_bottom,#ff8a3d,#fe6511)]"
          transition={{ type: "spring", stiffness: 400, damping: 34 }}
        />
      )}
      <span className="relative flex items-center gap-2">
        <PlatformIcon p={p} />
        {p.name}
      </span>
    </button>
  );
}

function Illustration({ platform }: { platform: Platform }) {
  const isFb = platform.name === "Facebook";
  return (
    <div className="relative aspect-580/488 w-full max-w-145 @container [--u:calc(100cqw/580)]">
      <div className="absolute inset-0 overflow-hidden">
        <img
          loading="lazy"
          src="/img/services/subtract.svg"
          alt=""
          className="absolute"
          style={{
            left: u(100.82),
            top: u(161),
            width: u(440),
            height: u(306),
          }}
        />
        <motion.img
          loading="lazy"
          src="/img/services/heart.webp"
          alt=""
          className="absolute object-cover"
          style={{ left: u(34.8), top: u(85), width: u(181), height: u(181) }}
          initial={{ rotate: -29.46 }}
        />
        <img
          loading="lazy"
          src="/img/services/target.webp"
          alt=""
          className="absolute -scale-x-100 object-cover"
          style={{ left: u(-37), top: u(262), width: u(297), height: u(297) }}
        />
        {/* platform badge */}
        <div
          className="absolute"
          style={{ left: u(373.82), top: u(71), width: u(199), height: u(202) }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={platform.name}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              {isFb ? (
                <img
                  loading="lazy"
                  src="/img/services/fb-badge.webp"
                  alt="Facebook"
                  className="size-full object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <div className="relative size-[70%] overflow-hidden rounded-[28%] shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
                    <img
                      loading="lazy"
                      src={`/img/platforms/${platform.icon}.webp`}
                      alt={platform.name}
                      className="absolute top-[-12.5%] left-[-12.5%] size-[125%] max-w-none"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <img
          loading="lazy"
          src="/img/services/character.webp"
          alt="Smiling woman holding a laptop"
          className="absolute -scale-x-100 object-cover object-top"
          style={{ left: u(125), top: 0, width: u(325), height: u(488) }}
        />
        <motion.img
          loading="lazy"
          src="/img/services/rocket.webp"
          alt=""
          className="absolute"
          style={{ left: u(411), top: u(279), width: u(219), height: u(219) }}
          initial={{ rotate: 1.06 }}
        />
      </div>
    </div>
  );
}

export function Services() {
  const [active, setActive] = useState(ROW1[0]);

  return (
    <section className="relative mt-20 overflow-hidden lg:mt-37.5">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 h-[3252px] w-[4875px] max-w-none -translate-x-1/2 opacity-20 mix-blend-luminosity"
          style={{
            WebkitMaskImage: "url(/img/services/pattern-mask.svg)",
            maskImage: "url(/img/services/pattern-mask.svg)",
            WebkitMaskPosition: "1477.7px 0",
            maskPosition: "1477.7px 0",
            WebkitMaskSize: "1920px 1263px",
            maskSize: "1920px 1263px",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        >
          <img
            loading="lazy"
            src="/img/services/pattern.webp"
            alt=""
            className="absolute inset-0 size-full max-w-none"
          />
        </div>
      </div>

      <div className="container-x relative flex flex-col gap-16 lg:gap-20">
        <GlowLine />

        <div className="flex flex-col items-center gap-12 lg:gap-15">
          <SectionHeading
            tag="SMM Panel Services"
            title={
              <>
                Our Affordable{" "}
                <span className="text-brand">SMM Panel Services</span> for Your
                Brand Success
              </>
            }
          >
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and
            drive conversions without overspending on social media marketing.
          </SectionHeading>

          <div className="flex w-full flex-col gap-10 lg:gap-12">
            <Reveal
              delay={0.1}
              className="flex flex-col gap-4"
              role="tablist"
              aria-label="Platforms"
            >
              {[ROW1, ROW2].map((row, r) => (
                <div
                  key={r}
                  className="flex flex-wrap justify-center gap-3 xl:flex-nowrap xl:justify-between xl:gap-0"
                >
                  {row.map((p) => (
                    <Tab
                      key={p.name}
                      p={p}
                      wide={r === 0}
                      active={active.name === p.name}
                      onClick={() => setActive(p)}
                    />
                  ))}
                </div>
              ))}
            </Reveal>

            <Reveal
              delay={0.15}
              className="relative overflow-hidden rounded-[20px] border border-[#fdf5a6]"
            >
              <div
                aria-hidden
                className="absolute inset-0 bg-[url(/img/ui/noise.webp)] bg-size-[307px_307px] opacity-40 mix-blend-plus-lighter"
              />
              <div className="relative flex flex-col items-center gap-8 px-5 pt-6 pb-10 lg:min-h-124.75 lg:flex-row lg:items-start lg:gap-20 lg:px-10 lg:pt-1 lg:pb-0">
                <div className="w-full max-w-145 lg:w-[41.5%] lg:shrink-0">
                  <Illustration platform={active} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-start gap-8 lg:mt-31.5 lg:max-w-150"
                  >
                    <div className="flex flex-col gap-3">
                      <h3 className="text-[20px] leading-normal font-semibold text-brand sm:text-[24px]">
                        Best SMM Panel for {active.name}
                      </h3>
                      <p className="text-[15px] leading-normal font-medium text-body sm:text-[16px]">
                        {copyFor(active.name)}
                      </p>
                    </div>
                    <a href="#" className="btn-primary group">
                      Our {active.name} Service
                      <img
                        loading="lazy"
                        src="/img/icons/arrow-up-right.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <a href="#" className="btn-primary group">
              View More Services &amp; Prices
              <img
                loading="lazy"
                src="/img/icons/arrow-up-right.svg"
                alt=""
                width={16}
                height={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        <GlowLine />
      </div>
    </section>
  );
}

/* ───────── HowToUse ───────── */

type Step = {
  title: string;
  body: string;
  cta: string;
  primary?: boolean;
};

const STEPS: Step[] = [
  {
    title: "Sign Up",
    body: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: "Sign Up Now",
    primary: true,
  },
  {
    title: "Add Funds",
    body: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: "Check Payment Methods",
  },
  {
    title: "Browse Our Services",
    body: "4,562+ services across 12 platforms — find the right service for your campaign.",
    cta: "Check Our Service",
  },
  {
    title: "Place Your Order",
    body: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    cta: "Sign Up Now",
  },
  {
    title: "Get Result",
    body: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    cta: "Sign Up Now",
  },
];

function StepCard({ step, i }: { step: Step; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: (i % 2) * 0.06,
      }}
      className="group relative pl-4"
    >
      <div
        className="gborder relative flex flex-col items-start gap-6 overflow-hidden rounded-[20px] px-6 py-7 transition-transform duration-500 group-hover:-translate-y-1 sm:px-10 sm:py-8 lg:min-h-58.5"
        style={{
          ["--gb" as string]:
            "linear-gradient(135deg, rgba(253,245,166,0.4), rgba(255,138,61,0.4))",
        }}
      >
        <img
          loading="lazy"
          src="/img/steps/abstract.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-px left-[calc(50%+156px)] h-176.5 w-235.5 max-w-none -translate-x-1/2 transition-opacity duration-500 group-hover:opacity-70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[20px] bg-[radial-gradient(400px_circle_at_0%_0%,rgba(255,138,61,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative flex max-w-137.5 flex-col gap-3">
          <h3 className="text-[22px] leading-normal font-semibold text-snow sm:text-[24px]">
            {step.title}
          </h3>
          <p className="text-[14px] leading-normal font-medium text-body">
            {step.body}
          </p>
        </div>
        {step.primary ? (
          <a href="#" className="btn-primary relative">
            <img
              loading="lazy"
              src="/img/icons/lock.svg"
              alt=""
              width={16}
              height={16}
            />
            {step.cta}
          </a>
        ) : (
          <a href="#" className="btn-outline relative">
            {step.cta}
          </a>
        )}
      </div>

      {/* Roman numeral badge */}
      <motion.img
        loading="lazy"
        src={`/img/steps/num${i + 1}.svg`}
        alt={`Step ${i + 1}`}
        width={32}
        height={32}
        className="absolute top-8.75 left-0 rounded-sm backdrop-blur-[2px] sm:top-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.12 }}
      />
    </motion.div>
  );
}

export function HowToUse() {
  return (
    <section className="relative mt-20 overflow-x-clip lg:mt-37.5">
      <div className="container-x relative">
        {/* world map backdrop */}
        <motion.img
          loading="lazy"
          src="/img/steps/worldmap.svg"
          alt=""
          aria-hidden
          style={{ x: "-50%" }}
          className="pointer-events-none absolute top-53 left-1/2 w-[min(1400px,140%)] max-w-none"
        />

        <div className="relative flex flex-col items-center gap-12 lg:gap-15">
          <SectionHeading
            tag="How does SMM Panel Work?"
            maxW="max-w-[675px]"
            title={
              <span className="capitalize">
                Want to start placing orders on our panel?{" "}
                <span className="block text-brand">
                  Follow these easy steps.
                </span>
              </span>
            }
          />

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-15 md:gap-y-15">
            {STEPS.map((s, i) => (
              <StepCard key={s.title} step={s} i={i} />
            ))}
          </div>

          <Reveal>
            <a href="#" className="btn-primary group">
              Get Started
              <Arrow />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
