"use client";

import Image from "next/image";

import { motion } from "motion/react";
import SectionHeading from "@/components/sections/SectionHeading";
import Rays from "@/components/sections/Rays";
import SignUpFree from "@/components/sections/SignUpFree";
import { Reveal } from "@/components/sections/motion";

/* ───────── Story ───────── */

const u = (n: number) => `calc(var(--u) * ${n})`;

const RINGS = [
  { s: 580, o: 0, fill: "rgba(255,138,61,0.04)" },
  { s: 480, o: 50, fill: "rgba(255,138,61,0.05)" },
  { s: 380, o: 100, fill: "rgba(255,138,61,0.07)" },
];

export function Story() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-15.5">
      <Rays />
      <div className="container-x relative flex flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex w-full max-w-130 flex-col items-center gap-8 lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-130"
            tag="SMM Panel Services Provider"
            title={
              <>
                The Story Behind <span className="text-brand">Inforisen</span>
              </>
            }
          >
            <div className="flex flex-col gap-2">
              <p>
                Inforisen started in 2020 after our founder experienced
                overpriced panels, frequent scams, slow delivery, and poor
                refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                orders across 20+ countries, including the USA, UK, India,
                Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>
              <p>
                We exist because resellers, creators, and businesses deserve a
                panel they can actually trust.
              </p>
            </div>
          </SectionHeading>
          <Reveal delay={0.15}>
            <SignUpFree />
          </Reveal>
        </div>

        <div className="relative aspect-639/580 w-full max-w-159.75 @container [--u:calc(100cqw/639)]">
          <div
            className="absolute"
            style={{ left: u(29), top: 0, width: u(600), height: u(580) }}
          >
            {RINGS.map((r, i) => (
              <motion.span
                key={r.s}
                className="absolute rounded-full border-[0.5px] border-brand-deep"
                style={{
                  left: u(r.o),
                  top: u(r.o),
                  width: u(r.s),
                  height: u(r.s),
                  background: r.fill,
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.12 - i * 0.1,
                }}
              />
            ))}
            <motion.div
              className="absolute rounded-full border-[0.5px] border-brand-deep bg-white"
              style={{
                left: u(150),
                top: u(150),
                width: u(280),
                height: u(280),
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 14,
                delay: 0.16,
              }}
            />
            <motion.img
              loading="lazy"
              src="/img/story/bitcoin.svg"
              alt="Bitcoin accepted"
              className="absolute"
              style={{
                left: u(116),
                top: u(115.6),
                width: u(348),
                height: u(348),
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
            />
            <motion.img
              loading="lazy"
              src="/img/story/arrow1.svg"
              alt=""
              aria-hidden
              className="absolute"
              style={{
                left: u(498),
                top: u(30.35),
                width: u(96),
                height: u(47),
                rotate: -165,
              }}
            />
            <motion.img
              loading="lazy"
              src="/img/story/arrow2.svg"
              alt=""
              aria-hidden
              className="absolute"
              style={{
                left: u(6.4),
                top: u(491.5),
                width: u(86.6),
                height: u(59.5),
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Affiliate ───────── */

export function Affiliate() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-11">
      <Rays />
      <div className="container-x relative flex flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex w-full max-w-130 flex-col items-center gap-8 lg:items-start">
          <SectionHeading
            align="left"
            maxW="max-w-[534px]"
            tag="Affiliate & Child Panel"
            title={
              <span className="capitalize text-brand">
                <span className="text-snow">Want to Earn Money with</span>{" "}
                Affiliate <br className="hidden lg:block" />& Child Panel in
                Bangladesh?
              </span>
            }
          >
            <div className="flex flex-col gap-2 lg:max-w-130">
              <p>
                If you&apos;re interested in partnering with us and starting to
                earn through our Affiliate or Child Panel program, this is the
                perfect opportunity for you. We provide high profit margins, a
                private child panel setup, and a super easy earning system —
                even if you have no technical skills.
              </p>
              <p>
                Contact Us Now &amp; Start Earning Instantly (Limited Offer).
              </p>
            </div>
          </SectionHeading>
          <Reveal delay={0.15}>
            <SignUpFree />
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-139.25"
        >
          <motion.img
            loading="lazy"
            src="/img/affiliate/illustration.webp"
            alt="Smiling partner giving two thumbs up beside a control panel and network icons"
            className="block h-auto w-full"
            width={557}
            height={586}
          />
        </motion.div>
      </div>
    </section>
  );
}
