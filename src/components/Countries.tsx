"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

const CARDS = [
  {
    title: "Best SMM Panel in the USA",
    body: "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left",
    y: 377,
  },
  {
    title: "Best SMM Panel in India",
    body: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right",
    y: 561,
  },
  {
    title: "Best SMM Panel in Bangladesh",
    body: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left",
    y: 745,
  },
  {
    title: "Best SMM Panel in the UK",
    body: "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right",
    y: 929,
  },
] as const;

const FLAGS = [
  { src: "usa", label: "United States" },
  { src: "india", label: "India" },
  { src: "bd", label: "Bangladesh" },
  { src: "england", label: "United Kingdom" },
];

const DOT_Y = [115, 299, 483, 668];

export default function Countries() {
  return (
    <section
      className="relative overflow-hidden py-16 lg:pt-20 lg:pb-[100px]"
      style={{
        background:
          "radial-gradient(farthest-corner at 100% 99%, rgba(255,138,61,0.3) 0%, rgba(0,0,0,0) 50%, rgba(255,138,61,0.3) 100%)",
      }}
    >
      <div className="container-x relative flex flex-col items-center">
        <SectionHeading
          tag="SMM Panel Provider"
          title={
            <>
              Best SMM Panel Provider <span className="text-brand">By Countries</span>
            </>
          }
        >
          The best SMM panel provider by country varies based on specific needs and preferences,
          <br className="hidden md:block" /> but several stand out in key regions
        </SectionHeading>

        {/* Timeline */}
        <div className="relative mt-12 w-full 2xl:mt-[126px] 2xl:h-[778px]">
          {/* connector (desktop) */}
          <motion.div
            className="absolute top-[-27px] left-[31.5%] hidden h-[808px] w-[37%] 2xl:block"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <img  loading="lazy" src="/img/countries/connector.svg" alt="" aria-hidden className="size-full" />
            {DOT_Y.map((y, i) => (
              <span
                key={y}
                aria-hidden
                className="absolute left-1/2 size-6 -translate-x-1/2 animate-ping rounded-full bg-brand/60"
                style={{ top: y - 12, animationDuration: "2.4s", animationDelay: `${i * 0.5}s` }}
              />
            ))}
          </motion.div>

          {/* vertical line (mobile/tablet) */}
          <div className="absolute top-0 bottom-0 left-[11px] w-1 rounded bg-[linear-gradient(#fdf5a6,#ff8a3d)] opacity-70 2xl:hidden" />

          <div className="flex flex-col gap-6 2xl:block">
            {CARDS.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, x: c.side === "left" ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.12 }}
                className={`gborder relative ml-9 p-6 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 sm:p-10 2xl:absolute 2xl:top-[var(--y)] 2xl:ml-0 2xl:min-h-[202px] 2xl:w-[42.64%] ${
                  c.side === "left"
                    ? "rounded-[16px] 2xl:left-0 2xl:rounded-l-none"
                    : "rounded-[16px] 2xl:right-0 2xl:rounded-r-none"
                }`}
                style={{
                  ["--gb-fill" as string]: "linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0.05))",
                  ["--gb" as string]: "linear-gradient(135deg, rgba(253,245,166,0.7), rgba(255,138,61,0.7))",
                  ["--y" as string]: `${c.y - 377}px`,
                }}
                data-side={c.side}
              >
                <span
                  aria-hidden
                  className="absolute top-8 -left-[31px] size-4 rounded-full border-4 border-black bg-brand 2xl:hidden"
                />
                <div className="flex max-w-[494px] flex-col gap-2">
                  <h3 className="text-[20px] leading-[1.5] font-semibold text-brand">{c.title}</h3>
                  <p className="text-[14px] leading-[1.5] text-body">{c.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <Reveal className="relative mt-12 w-full max-w-[888px] 2xl:mt-[80px]">
          <div className="flex flex-col items-center gap-4 rounded-[16px] bg-white/5 p-6 text-center backdrop-blur-md sm:p-8">
            <p className="text-[14px] leading-[1.5] font-medium text-snow">
              These providers excel in their respective countries by offering tailored solutions, understanding local
              dynamics, and delivering <br className="hidden lg:block" />
              results that meet the unique needs of businesses and individuals in the{" "}
              <span className="text-brand">UK, USA, India, and Bangladesh.</span>
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {FLAGS.map((f, i) => (
                <motion.img loading="lazy"
                  key={f.src}
                  src={`/img/countries/${f.src}.webp`}
                  alt={f.label}
                  title={f.label}
                  width={100}
                  height={58}
                  className="h-10 w-[68px] rounded-[4px] object-cover sm:h-[58px] sm:w-[100px]"
                  initial={{ opacity: 0, y: 16, rotateX: 90 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -4, scale: 1.06 }}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
