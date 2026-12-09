"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Arrow from "./Arrow";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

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
      initial={{ opacity: 0, y: 40, x: i % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
      className="group relative pl-4"
    >
      <div
        className="gborder relative flex flex-col items-start gap-6 overflow-hidden rounded-[20px] px-6 py-7 transition-transform duration-500 group-hover:-translate-y-1 sm:px-10 sm:py-8 lg:min-h-[234px]"
        style={{
          ["--gb" as string]:
            "linear-gradient(135deg, rgba(253,245,166,0.4), rgba(255,138,61,0.4))",
        }}
      >
        <img           loading="lazy" src="/img/steps/abstract.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-[-1px] left-[calc(50%+156px)] h-[706px] w-[942px] max-w-none -translate-x-1/2 transition-opacity duration-500 group-hover:opacity-70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[20px] bg-[radial-gradient(400px_circle_at_0%_0%,rgba(255,138,61,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative flex max-w-[550px] flex-col gap-3">
          <h3 className="text-[22px] leading-[1.5] font-semibold text-snow sm:text-[24px]">{step.title}</h3>
          <p className="text-[14px] leading-[1.5] font-medium text-body">{step.body}</p>
        </div>
        {step.primary ? (
          <a href="#" className="btn-primary relative">
            <img  loading="lazy" src="/img/icons/lock.svg" alt="" width={16} height={16} />
            {step.cta}
          </a>
        ) : (
          <a href="#" className="btn-outline relative">
            {step.cta}
          </a>
        )}
      </div>

      {/* Roman numeral badge */}
      <motion.img loading="lazy"
        src={`/img/steps/num${i + 1}.svg`}
        alt={`Step ${i + 1}`}
        width={32}
        height={32}
        className="absolute top-[35px] left-0 rounded-[4px] backdrop-blur-[2px] sm:top-10"
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 }}
      />
    </motion.div>
  );
}

export default function HowToUse() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mapY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.04]);

  return (
    <section ref={ref} className="relative mt-20 overflow-x-clip lg:mt-[150px]">
      <div className="container-x relative">
        {/* world map backdrop */}
        <motion.img loading="lazy"
          src="/img/steps/worldmap.svg"
          alt=""
          aria-hidden
          style={{ y: mapY, scale: mapScale, x: "-50%" }}
          className="pointer-events-none absolute top-[212px] left-1/2 w-[min(1400px,140%)] max-w-none"
        />

        <div className="relative flex flex-col items-center gap-12 lg:gap-[60px]">
          <SectionHeading
            tag="How does SMM Panel Work?"
            maxW="max-w-[675px]"
            title={
              <span className="capitalize">
                Want to start placing orders on our panel?{" "}
                <span className="block text-brand">Follow these easy steps.</span>
              </span>
            }
          />

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-[60px] md:gap-y-[60px]">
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
