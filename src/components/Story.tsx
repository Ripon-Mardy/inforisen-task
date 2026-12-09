"use client";

import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

const u = (n: number) => `calc(var(--u) * ${n})`;

export function Rays() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      <img         loading="lazy" src="/img/story/rays.webp"
        alt=""
        className="absolute top-[-572px] left-[calc(50%-1017px)] h-[1341px] w-[2034px] max-w-none"
      />
    </div>
  );
}

export function SignUpFree() {
  return (
    <a href="#" className="btn-primary">
      <img  loading="lazy" src="/img/icons/lock.svg" alt="" width={16} height={16} />
      Sign Up for Free
    </a>
  );
}

const RINGS = [
  { s: 580, o: 0, fill: "rgba(255,138,61,0.04)" },
  { s: 480, o: 50, fill: "rgba(255,138,61,0.05)" },
  { s: 380, o: 100, fill: "rgba(255,138,61,0.07)" },
];

export default function Story() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-[62px]">
      <Rays />
      <div className="container-x relative flex flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex w-full max-w-[520px] flex-col items-center gap-8 lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[520px]"
            tag="SMM Panel Services Provider"
            title={
              <>
                The Story Behind <span className="text-brand">Inforisen</span>
              </>
            }
          >
            <div className="flex flex-col gap-2">
              <p>
                Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow
                delivery, and poor refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including
                the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank
                details. Our Trade License is publicly listed, and every transaction runs through verified payment
                gateways.
              </p>
              <p>We exist because resellers, creators, and businesses deserve a panel they can actually trust.</p>
            </div>
          </SectionHeading>
          <Reveal delay={0.15}>
            <SignUpFree />
          </Reveal>
        </div>

        {/* Bitcoin rings illustration (639 x 580) */}
        <div className="relative aspect-[639/580] w-full max-w-[639px] [container-type:inline-size] [--u:calc(100cqw/639)]">
          <div className="absolute" style={{ left: u(29), top: 0, width: u(600), height: u(580) }}>
            {RINGS.map((r, i) => (
              <motion.span
                key={r.s}
                className="absolute rounded-full border-[0.5px] border-brand-deep"
                style={{ left: u(r.o), top: u(r.o), width: u(r.s), height: u(r.s), background: r.fill }}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 - i * 0.1 }}
              >
                <motion.span
                  className="absolute inset-0 rounded-full border border-brand/40"
                  animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
                />
              </motion.span>
            ))}
            <motion.div
              className="absolute rounded-full border-[0.5px] border-brand-deep bg-white"
              style={{ left: u(150), top: u(150), width: u(280), height: u(280) }}
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.4 }}
            />
            <motion.img loading="lazy"
              src="/img/story/bitcoin.svg"
              alt="Bitcoin accepted"
              className="absolute"
              style={{ left: u(116), top: u(115.6), width: u(348), height: u(348) }}
              initial={{ opacity: 0, rotateY: 180, scale: 0.5 }}
              whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              whileHover={{ rotateY: 360, transition: { duration: 1 } }}
            />
            <motion.img loading="lazy"
              src="/img/story/arrow1.svg"
              alt=""
              aria-hidden
              className="absolute"
              style={{ left: u(498), top: u(30.35), width: u(96), height: u(47), rotate: -165 }}
              animate={{ x: [0, 6, 0], y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img loading="lazy"
              src="/img/story/arrow2.svg"
              alt=""
              aria-hidden
              className="absolute"
              style={{ left: u(6.4), top: u(491.5), width: u(86.6), height: u(59.5) }}
              animate={{ x: [0, -6, 0], y: [0, 6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
