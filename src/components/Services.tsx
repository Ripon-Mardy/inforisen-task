"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import SectionHeading, { GlowLine } from "./SectionHeading";
import { Reveal } from "./motion";

const u = (n: number) => `calc(var(--u) * ${n})`;

type Platform = {
  name: string;
  icon: string;
  /** optional second, smaller icon stacked on top (as in the design) */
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
  { name: "Traffic", icon: "flickr", overlay: { src: "globe", size: 12, x: 6, y: 6, bg: "#d4d5d4" } },
  { name: "Shopee", icon: "reddit", zoom: 120, overlay: { src: "shopee", size: 10, x: 7, y: 8 } },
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
        <img           loading="lazy" src={`/img/platforms/${p.icon}.webp`}
          alt=""
          className="absolute max-w-none"
          style={{ width: `${z}%`, height: `${z}%`, left: `${off}%`, top: `${off}%` }}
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
          <img  loading="lazy" src={`/img/platforms/${p.overlay.src}.webp`} alt="" className="size-full scale-150 object-cover" />
        </span>
      )}
    </span>
  );
}

function Tab({ p, active, onClick, wide }: { p: Platform; active: boolean; onClick: () => void; wide: boolean }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative flex h-12 items-center justify-center gap-2 rounded-[12px] px-4 text-[15px] font-semibold whitespace-nowrap text-snow transition-all duration-300 sm:h-14 sm:px-6 sm:text-[16px] ${
        wide ? "xl:w-[220px]" : "xl:w-[186px]"
      } ${
        active
          ? "border border-white shadow-[inset_0_1px_16px_#ffeddb,inset_0_1px_4px_#ffeddb,0_24px_16px_rgba(255,138,61,0.2)]"
          : "border border-[#fdf5a6] hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10"
      }`}
    >
      {active && (
        <motion.span
          layoutId="service-tab"
          className="absolute inset-0 -z-0 rounded-[11px] bg-[linear-gradient(to_bottom,#ff8a3d,#fe6511)]"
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
    <div className="relative aspect-[580/488] w-full max-w-[580px] [container-type:inline-size] [--u:calc(100cqw/580)]">
      <div className="absolute inset-0 overflow-hidden">
        <img           loading="lazy" src="/img/services/subtract.svg"
          alt=""
          className="absolute"
          style={{ left: u(100.82), top: u(161), width: u(440), height: u(306) }}
        />
        <motion.img loading="lazy"
          src="/img/services/heart.webp"
          alt=""
          className="absolute object-cover"
          style={{ left: u(34.8), top: u(85), width: u(181), height: u(181) }}
          initial={{ rotate: -29.46 }}
          animate={{ rotate: [-29.46, -22, -29.46], y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <img           loading="lazy" src="/img/services/target.webp"
          alt=""
          className="absolute -scale-x-100 object-cover"
          style={{ left: u(-37), top: u(262), width: u(297), height: u(297) }}
        />
        {/* platform badge */}
        <div className="absolute" style={{ left: u(373.82), top: u(71), width: u(199), height: u(202) }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={platform.name}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              {isFb ? (
                <img  loading="lazy" src="/img/services/fb-badge.webp" alt="Facebook" className="animate-float size-full object-cover" />
              ) : (
                <div className="animate-float flex size-full items-center justify-center">
                  <div className="relative size-[70%] overflow-hidden rounded-[28%] shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
                    <img                       loading="lazy" src={`/img/platforms/${platform.icon}.webp`}
                      alt={platform.name}
                      className="absolute top-[-12.5%] left-[-12.5%] size-[125%] max-w-none"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <img           loading="lazy" src="/img/services/character.webp"
          alt="Smiling woman holding a laptop"
          className="absolute -scale-x-100 object-cover object-top"
          style={{ left: u(125), top: 0, width: u(325), height: u(488) }}
        />
        <motion.img loading="lazy"
          src="/img/services/rocket.webp"
          alt=""
          className="absolute"
          style={{ left: u(411), top: u(279), width: u(219), height: u(219) }}
          initial={{ rotate: 1.06 }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(ROW1[0]);

  return (
    <section className="relative mt-20 overflow-hidden lg:mt-[150px]">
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
          <img  loading="lazy" src="/img/services/pattern.webp" alt="" className="absolute inset-0 size-full max-w-none" />
        </div>
      </div>

      <div className="container-x relative flex flex-col gap-16 lg:gap-20">
        <GlowLine />

        <div className="flex flex-col items-center gap-12 lg:gap-[60px]">
          <SectionHeading
            tag="SMM Panel Services"
            title={
              <>
                Our Affordable <span className="text-brand">SMM Panel Services</span> for Your Brand Success
              </>
            }
          >
            Our social media marketing panel services cover every major platform at prices starting at $0.01.
            Resellers, creators, and businesses use our panel to grow their follower base, increase engagement,
            and drive conversions without overspending on social media marketing.
          </SectionHeading>

          <div className="flex w-full flex-col gap-10 lg:gap-12">
            <Reveal delay={0.1} className="flex flex-col gap-4" role="tablist" aria-label="Platforms">
              {[ROW1, ROW2].map((row, r) => (
                <div key={r} className="flex flex-wrap justify-center gap-3 xl:flex-nowrap xl:justify-between xl:gap-0">
                  {row.map((p) => (
                    <Tab key={p.name} p={p} wide={r === 0} active={active.name === p.name} onClick={() => setActive(p)} />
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
                className="absolute inset-0 bg-[url(/img/ui/noise.webp)] bg-[length:307px_307px] opacity-40 mix-blend-plus-lighter"
              />
              <div className="relative flex flex-col items-center gap-8 px-5 pt-6 pb-10 lg:min-h-[499px] lg:flex-row lg:items-start lg:gap-20 lg:px-10 lg:pt-1 lg:pb-0">
                <div className="w-full max-w-[580px] lg:w-[41.5%] lg:shrink-0">
                  <Illustration platform={active} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.name}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-start gap-8 lg:mt-[126px] lg:max-w-[600px]"
                  >
                    <div className="flex flex-col gap-3">
                      <h3 className="text-[20px] leading-[1.5] font-semibold text-brand sm:text-[24px]">
                        Best SMM Panel for {active.name}
                      </h3>
                      <p className="text-[15px] leading-[1.5] font-medium text-body sm:text-[16px]">
                        {copyFor(active.name)}
                      </p>
                    </div>
                    <a href="#" className="btn-primary group">
                      Our {active.name} Service
                      <img                         loading="lazy" src="/img/icons/arrow-up-right.svg"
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
              <img                 loading="lazy" src="/img/icons/arrow-up-right.svg"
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
