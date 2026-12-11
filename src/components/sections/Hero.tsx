"use client";

import { motion } from "motion/react";
import {
  Reveal,
  CountUp,
  Stagger,
  StaggerItem,
} from "@/components/sections/motion";
import TiltCard from "@/components/sections/TiltCard";

/* ───────── Hero ───────── */

const u = (n: number) => `calc(var(--u) * ${n})`;
const ease = [0.22, 1, 0.36, 1] as const;

const SOCIALS = [
  { src: "fb", left: 184, label: "Facebook" },
  { src: "ig", left: 264, label: "Instagram" },
  { src: "lk", left: 343, label: "LinkedIn" },
  { src: "sp", left: 423, label: "Spotify" },
  { src: "tel", left: 504, label: "Telegram" },
  { src: "tk", left: 583, label: "TikTok" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease, delay },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-27.5 pb-16 lg:min-h-240 lg:pt-24 lg:pb-27.5">
      {/* Background: globe, glow and vertical bars */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/img/hero/bg.svg"
          alt=""
          className="absolute top-0 left-1/2 h-full min-h-240 w-[1920px] max-w-none -translate-x-1/2 object-cover"
        />
      </div>

      <div className="container-x relative flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-4 lg:pt-18">
        {/* Copy */}
        <div className="flex w-full max-w-163.5 flex-col items-center gap-10 text-center lg:w-[47%] lg:shrink-0 lg:items-start lg:gap-12 lg:text-left">
          <div className="flex flex-col items-center gap-4 lg:items-start">
            <motion.span {...fadeUp(0.2)} className="tag">
              World&apos;s #1 SMM PANEL
            </motion.span>
            <motion.h1
              {...fadeUp(0.3)}
              className="font-display text-[34px] leading-[1.2] text-snow sm:text-[42px] xl:text-[48px]"
            >
              World&apos;s Best and <br className="hidden sm:block" />
              <span className="text-brand">Cheapest SMM Panel </span>
              Services Provider
            </motion.h1>
            <motion.div
              {...fadeUp(0.45)}
              className="flex max-w-144.25 flex-col gap-2 text-[15px] leading-[1.6] font-medium text-body sm:text-[16px]"
            >
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered.
                Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p>Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
            </motion.div>
          </div>

          <motion.div
            {...fadeUp(0.6)}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <a href="#" className="btn-primary w-full px-6 sm:w-51.5">
              <img src="/img/icons/lock.svg" alt="" width={16} height={16} />
              Sign In
            </a>
            <a href="#" className="btn-ghost w-full sm:w-50">
              Create An Account
            </a>
          </motion.div>
        </div>

        {/* Artwork (730 x 754 in design) */}
        <div className="relative aspect-730/754 w-full max-w-182.5 overflow-hidden @container [--u:calc(100cqw/730)] lg:flex-1">
          {/* planet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.12 }}
            className="absolute"
            style={{ left: u(164), top: u(197), width: u(517), height: u(517) }}
          >
            <div className="absolute" style={{ inset: "-14.9%" }}>
              <img
                src="/img/hero/ellipse.svg"
                alt=""
                className="block size-full max-w-none"
              />
            </div>
            <img
              src="/img/hero/vectary.webp"
              alt=""
              className="absolute inset-0 size-full rounded-full object-cover object-bottom"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
            className="absolute"
            style={{
              left: u(182),
              top: 0,
              width: u(510),
              height: u(765),
              WebkitMaskImage: "url(/img/hero/character-mask.svg)",
              maskImage: "url(/img/hero/character-mask.svg)",
              WebkitMaskSize: `${u(517)} ${u(517)}`,
              maskSize: `${u(517)} ${u(517)}`,
              WebkitMaskPosition: `${u(-18)} ${u(197)}`,
              maskPosition: `${u(-18)} ${u(197)}`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
            }}
          >
            <img
              src="/img/hero/character.webp"
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
          </motion.div>

          {/* whiteboard */}
          <motion.div
            initial={{ opacity: 0, rotate: -13.88 }}
            animate={{ opacity: 1, rotate: -13.88 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
            className="absolute"
            style={{
              left: u(18),
              top: u(431),
              width: u(287.5),
              height: u(184.8),
            }}
          >
            <div
              className="relative size-full overflow-hidden"
              style={{ animationDelay: "1s" }}
            >
              <img
                src="/img/hero/whiteboard.webp"
                alt=""
                className="absolute max-w-none"
                style={{
                  left: "-13.84%",
                  top: "-13.91%",
                  width: "133.93%",
                  height: "123.65%",
                }}
              />
            </div>
          </motion.div>

          {/* character: top half (head/shoulders over the planet) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
            className="absolute overflow-hidden"
            style={{ left: u(182), top: 0, width: u(510), height: u(601) }}
          >
            <img
              src="/img/hero/character.webp"
              alt="Smiling marketer giving a thumbs up"
              className="absolute top-0 left-0 w-full max-w-none"
              style={{ height: "127.29%" }}
            />
          </motion.div>

          {/* growth chart */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.95 }}
            className="absolute"
            style={{ left: u(292), top: u(211), width: u(503), height: u(503) }}
          >
            <img
              src="/img/hero/bar-graph.webp"
              alt=""
              className="size-full object-cover"
              style={{ animationDuration: "7s" }}
            />
          </motion.div>

          {/* social glass bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.46 }}
            className="absolute inset-0"
          >
            <div
              className="absolute bg-white/4 backdrop-blur-md"
              style={{
                left: u(152),
                top: u(626),
                width: u(542),
                height: u(128),
                borderRadius: u(20),
              }}
            />
            {SOCIALS.map((s) => (
              <motion.a
                key={s.src}
                href="#"
                aria-label={s.label}
                className="absolute block"
                style={{
                  left: u(s.left),
                  top: u(650),
                  width: u(80),
                  height: u(80),
                }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={`/img/social/${s.src}.webp`}
                  alt=""
                  className="size-full object-cover"
                />
              </motion.a>
            ))}
          </motion.div>

          {/* brand pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.52 }}
            className="absolute inset-0"
          >
            <div
              className="absolute bg-brand opacity-20 blur-[10px]"
              style={{
                left: u(272),
                top: u(578),
                width: u(301),
                height: u(72),
              }}
            />
            <div
              className="absolute flex items-center justify-center bg-white/4 backdrop-blur-md"
              style={{
                left: u(274),
                top: u(578),
                width: u(319),
                height: u(68),
                borderRadius: u(20),
              }}
            >
              <span
                className="font-inter font-bold text-snow"
                style={{ fontSize: u(28), letterSpacing: u(0.56) }}
              >
                Inforisen
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────── GlobalGrowth ───────── */

const STARS = [
  { src: "s1", x: 996, y: 25, s: 14 },
  { src: "s2", x: 127, y: 328, s: 21 },
  { src: "s5", x: 249, y: 98, s: 16 },
  { src: "s4", x: 1133, y: 272, s: 28 },
  { src: "s1", x: 1780, y: 106, s: 14 },
];

export function GlobalGrowth() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1920px] -translate-x-1/2 opacity-60 2xl:block"
      >
        {STARS.map((s, i) => (
          <img
            loading="lazy"
            key={i}
            src={`/img/stars/${s.src}.svg`}
            alt=""
            className="absolute"
            style={{
              left: s.x,
              top: `${(s.y / 395) * 100}%`,
              width: s.s,
              height: s.s,
            }}
          />
        ))}
      </div>

      <div className="container-x relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <Reveal className="flex flex-col gap-4 lg:max-w-146.25">
          <span className="tag self-start">Global Leader in SMM</span>
          <div className="flex flex-col gap-2 font-mono">
            <h2 className="text-[26px] leading-[1.33] font-semibold tracking-[-0.04em] text-brand sm:text-[36px]">
              #1 Global Growth Platform
            </h2>
            <p className="text-[22px] leading-[1.4] font-medium tracking-[-0.04em] text-snow sm:text-[32px]">
              Join us today, and let&apos;s take your social media expertise to
              the next level!
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={0.15}
          className="flex flex-col items-start gap-6 lg:max-w-146"
        >
          <p className="text-[16px] leading-normal font-medium text-body">
            We started as a wholesale SMM panel built for resellers. We grew
            into a platform trusted by creators, agencies, and brands across 20+
            countries, with one dashboard, fast delivery, and pricing that
            actually leaves room for profit.
          </p>
          <a href="#" className="btn-primary group">
            Get In Touch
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
    </section>
  );
}

/* ───────── Counter ───────── */

type Stat = {
  label: string;
  value: string;
  icon: string;
  w: number;
  inset: string;
  flip?: boolean;
};

const ROW1: Stat[] = [
  {
    label: "Total Active Users",
    value: "13,485",
    icon: "active-users",
    w: 62,
    inset: "9.37% 4.22% 19.89% 2.87%",
  },
  {
    label: "Total Services",
    value: "4,298",
    icon: "support",
    w: 50,
    inset: "0",
    flip: true,
  },
  {
    label: "Total Users",
    value: "13,590",
    icon: "users",
    w: 50,
    inset: "9.37% 5.21% 19.89% 5.21%",
  },
  {
    label: "Total Orders",
    value: "13,90,199",
    icon: "clipboard",
    w: 50,
    inset: "0 10.72%",
    flip: true,
  },
];
const ROW2: Stat[] = [
  {
    label: "Total Completed Orders",
    value: "11,09,869",
    icon: "package",
    w: 50,
    inset: "4.68% 4.73% 4.68% 4.69%",
  },
  {
    label: "Total Ticket",
    value: "10,561",
    icon: "ticket",
    w: 50,
    inset: "8.37% 2.08% 8.33% 2.08%",
    flip: true,
  },
];

function StatCard({ s }: { s: Stat }) {
  return (
    <TiltCard
      className="relative flex h-46.5 w-full flex-col items-center rounded-xl pt-7 shadow-[0_0_0_1px_rgba(143,84,46,0.4),0_0_0_3px_#231f20,0_0_0_4px_rgba(143,84,46,0.8)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,138,61,0.6),0_0_0_3px_#231f20,0_0_0_4px_rgba(255,138,61,1),0_20px_60px_-10px_rgba(255,119,0,0.35)]"
      style={{
        backgroundImage: `linear-gradient(${s.flip ? 233.35 : 126.66}deg, #231f20 18.8%, #1c1717 73.04%, #ff7700 125.63%)`,
      }}
    >
      <div className="relative h-12.5" style={{ width: s.w }}>
        <div className="absolute" style={{ inset: s.inset }}>
          <img
            loading="lazy"
            src={`/img/counter/${s.icon}.svg`}
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>
      <div className="mt-5.5 flex flex-col items-center gap-1 text-center">
        <p className="text-[14px] font-medium text-body capitalize">
          {s.label}
        </p>
        <p className="text-[28px] font-semibold text-brand tabular-nums">
          <CountUp value={s.value} />
        </p>
      </div>
    </TiltCard>
  );
}

export function Counter() {
  return (
    <section className="relative overflow-hidden pt-16 pb-14 lg:pt-33.25 lg:pb-5">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          loading="lazy"
          src="/img/counter/bg.svg"
          alt=""
          className="absolute top-1/2 left-1/2 h-195.25 w-[2240px] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      <div className="container-x relative flex flex-col items-center gap-15">
        <Stagger
          className="flex w-full flex-col items-center gap-7.75"
          gap={0.08}
        >
          <div className="grid w-full grid-cols-1 gap-7.75 sm:grid-cols-2 xl:grid-cols-4">
            {ROW1.map((s) => (
              <StaggerItem key={s.label}>
                <StatCard s={s} />
              </StaggerItem>
            ))}
          </div>

          <div className="grid w-full grid-cols-1 gap-7.75 sm:grid-cols-2 xl:w-[calc(50%-15.5px)]">
            {ROW2.map((s) => (
              <StaggerItem key={s.label}>
                <StatCard s={s} />
              </StaggerItem>
            ))}
          </div>
        </Stagger>

        <Reveal delay={0.2}>
          <a href="#" className="btn-primary group w-70">
            Starting Prices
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
    </section>
  );
}
