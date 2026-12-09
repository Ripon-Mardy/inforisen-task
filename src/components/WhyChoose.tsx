"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";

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

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <img         loading="lazy" src="/img/why/bg.webp"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />
      <div className="container-x relative flex flex-col items-center gap-12 lg:gap-[60px]">
        <SectionHeading tag="Why Choose Us" title="Why Users Choose Us?" />

        <div className="grid w-full grid-cols-1 gap-[30px] md:grid-cols-3">
          {CARDS.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              aria-label={`Rated 5 stars on ${c.name}`}
              initial={{ opacity: 0, y: 40, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="gborder group relative mx-auto block aspect-[447/245] w-full max-w-[447px] overflow-hidden rounded-[20px] backdrop-blur-[2px] [container-type:inline-size] [--u:calc(100cqw/447)]"
              style={{
                ["--gb-fill" as string]: "linear-gradient(rgba(255,255,255,0.02), rgba(255,255,255,0.02))",
                ["--gb" as string]: "linear-gradient(135deg, #fdf5a6, rgba(255,138,61,0) 50%, #ff8a3d)",
              }}
            >
              <span
                aria-hidden
                className="absolute inset-0 bg-[url(/img/ui/noise.webp)] bg-[length:200px_200px] opacity-[0.06] mix-blend-plus-lighter"
              />
              <img                 loading="lazy" src={`/img/why/${c.streak.src}.webp`}
                alt=""
                aria-hidden
                className="absolute max-w-none transition-transform duration-700 group-hover:translate-x-3"
                style={{ left: u(c.streak.x), top: u(c.streak.y), width: u(c.streak.w), height: u(c.streak.h) }}
              />
              <img                 loading="lazy" src={`/img/why/${c.logo.src}.svg`}
                alt={c.name}
                className="absolute transition-transform duration-500 group-hover:scale-105"
                style={{ left: u(c.logo.x), top: u(c.logo.y), width: u(c.logo.w), height: u(c.logo.h) }}
              />
              <motion.img loading="lazy"
                src="/img/why/stars.svg"
                alt="5 out of 5 stars"
                className="absolute"
                style={{ left: u(135.5), top: u(148), width: u(176), height: u(32) }}
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 + i * 0.15, ease: "easeOut" }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
