"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** design px -> fluid unit inside the 730px-wide hero artwork */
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
  transition: { duration: 0.9, ease, delay },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-[110px] pb-16 lg:min-h-[960px] lg:pt-[96px] lg:pb-[110px]">
      {/* Background: globe, glow and vertical bars */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 -z-0">
        <img
          src="/img/hero/bg.svg"
          alt=""
          className="absolute top-0 left-1/2 h-full min-h-[960px] w-[1920px] max-w-none -translate-x-1/2 object-cover"
        />
      </motion.div>

      <div className="container-x relative flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-4 lg:pt-[72px]">
        {/* Copy */}
        <div className="flex w-full max-w-[654px] flex-col items-center gap-10 text-center lg:w-[47%] lg:shrink-0 lg:items-start lg:gap-12 lg:text-left">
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
              className="flex max-w-[577px] flex-col gap-2 text-[15px] leading-[1.6] font-medium text-body sm:text-[16px]"
            >
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders
                begin in 1 minute.
              </p>
              <p>Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
            </motion.div>
          </div>

          <motion.div {...fadeUp(0.6)} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#" className="btn-primary w-full px-6 sm:w-[206px]">
              <img src="/img/icons/lock.svg" alt="" width={16} height={16} />
              Sign In
            </a>
            <a href="#" className="btn-ghost w-full sm:w-[200px]">
              Create An Account
            </a>
          </motion.div>
        </div>

        {/* Artwork (730 x 754 in design) */}
        <motion.div
          style={{ y: artY }}
          className="relative aspect-[730/754] w-full max-w-[730px] overflow-hidden [container-type:inline-size] [--u:calc(100cqw/730)] lg:flex-1"
        >
          {/* planet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.3 }}
            className="absolute"
            style={{ left: u(164), top: u(197), width: u(517), height: u(517) }}
          >
            <div className="absolute" style={{ inset: "-14.9%" }}>
              <img src="/img/hero/ellipse.svg" alt="" className="block size-full max-w-none" />
            </div>
            <img
              src="/img/hero/vectary.webp"
              alt=""
              className="animate-spin-slow absolute inset-0 size-full rounded-full object-cover object-bottom"
            />
          </motion.div>

          {/* character: lower half clipped by the planet circle */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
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
            <img src="/img/hero/character.webp" alt="" className="absolute inset-0 size-full object-cover" />
          </motion.div>

          {/* whiteboard */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotate: -25 }}
            animate={{ opacity: 1, x: 0, rotate: -13.88 }}
            transition={{ duration: 1.1, ease, delay: 0.8 }}
            className="absolute"
            style={{ left: u(18), top: u(431), width: u(287.5), height: u(184.8) }}
          >
            <div className="animate-float relative size-full overflow-hidden" style={{ animationDelay: "1s" }}>
              <img
                src="/img/hero/whiteboard.webp"
                alt=""
                className="absolute max-w-none"
                style={{ left: "-13.84%", top: "-13.91%", width: "133.93%", height: "123.65%" }}
              />
            </div>
          </motion.div>

          {/* character: top half (head/shoulders over the planet) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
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
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.95 }}
            className="absolute"
            style={{ left: u(292), top: u(211), width: u(503), height: u(503) }}
          >
            <img
              src="/img/hero/bar-graph.webp"
              alt=""
              className="animate-float size-full object-cover"
              style={{ animationDuration: "7s" }}
            />
          </motion.div>

          {/* social glass bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.15 }}
            className="absolute inset-0"
          >
            <div
              className="absolute bg-white/[0.04] backdrop-blur-md"
              style={{ left: u(152), top: u(626), width: u(542), height: u(128), borderRadius: u(20) }}
            />
            {SOCIALS.map((s, i) => (
              <motion.a
                key={s.src}
                href="#"
                aria-label={s.label}
                className="absolute block"
                style={{ left: u(s.left), top: u(650), width: u(80), height: u(80) }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
                whileHover={{ scale: 1.15, rotate: -6 }}
              >
                <img src={`/img/social/${s.src}.webp`} alt="" className="size-full object-cover" />
              </motion.a>
            ))}
          </motion.div>

          {/* brand pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 1.3 }}
            className="absolute inset-0"
          >
            <div
              className="absolute bg-brand opacity-20 blur-[10px]"
              style={{ left: u(272), top: u(578), width: u(301), height: u(72) }}
            />
            <div
              className="absolute flex items-center justify-center bg-white/[0.04] backdrop-blur-md"
              style={{ left: u(274), top: u(578), width: u(319), height: u(68), borderRadius: u(20) }}
            >
              <span className="font-inter font-bold text-snow" style={{ fontSize: u(28), letterSpacing: u(0.56) }}>
                Inforisen
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
