"use client";

import { motion } from "motion/react";
import Arrow from "./Arrow";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

const u = (n: number) => `calc(var(--u) * ${n})`;

const LOGOS = [
  { src: "amex", label: "American Express", x: 290, y: 92 },
  { src: "mastercard", label: "Mastercard", x: 1046, y: 92 },
  { src: "nexus", label: "DBBL Nexus Pay", x: 659, y: 180 },
  { src: "bkash", label: "bKash", x: 436, y: 289 },
  { src: "nagad", label: "Nagad", x: 882, y: 293 },
  { src: "visa", label: "Visa", x: 124, y: 353 },
  { src: "upay", label: "Upay", x: 1216, y: 353 },
  { src: "unionpay", label: "UnionPay", x: 659, y: 428 },
];

const DOTS = [
  { x: 778, y: 201, s: 12.7 },
  { x: 386, y: 159, s: 12.7 },
  { x: 688, y: 330, s: 12 },
  { x: 184, y: 239, s: 12 },
  { x: 1059.5, y: 289, s: 14.5 },
  { x: 823.4, y: 448, s: 12.6 },
  { x: 357, y: 428, s: 12.6 },
];

export default function PaymentMethods() {
  return (
    <section className="relative mt-20 lg:mt-[150px]">
      <div className="container-x flex flex-col items-center">
        <div className="flex flex-col items-center gap-8">
          <SectionHeading
            tag="Payment Methods"
            title={
              <>
                <span className="text-brand">10+ Payment Methods Available</span>
                <br />
                For International User and Local Users
              </>
            }
          >
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic
            Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted.
            <br className="hidden md:block" /> Every transaction is verified through Pay Station and EPS gateways.
          </SectionHeading>
          <Reveal delay={0.1}>
            <a href="#" className="btn-primary group">
              Create An Account
              <Arrow />
            </a>
          </Reveal>
        </div>

        {/* Orbit of payment logos (1400 x 524 in design) */}
        <div className="relative mt-6 aspect-[1400/524] w-full max-w-[1400px] [container-type:inline-size] [--u:calc(100cqw/1400)] md:mt-0">
          <motion.img loading="lazy"
            src="/img/paymethods/arcs.svg"
            alt=""
            aria-hidden
            className="absolute left-0 w-full"
            style={{ top: u(-26), height: u(484) }}
            initial={{ opacity: 0, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {DOTS.map((d, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.45)]"
              style={{
                left: u(d.x),
                top: u(d.y),
                width: u(d.s),
                height: u(d.s),
                animation: `twinkle 2.4s ease-in-out ${i * 0.35}s infinite`,
              }}
            />
          ))}

          {LOGOS.map((l, i) => (
            <motion.div
              key={l.src}
              className="absolute"
              style={{ left: u(l.x - 14), top: u(l.y - 14), width: u(109), height: u(109) }}
              initial={{ opacity: 0, scale: 0.4, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.2 + i * 0.07 }}
            >
              <motion.img loading="lazy"
                src={`/img/paymethods/${l.src}.webp`}
                alt={l.label}
                title={l.label}
                className="size-full cursor-pointer"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.4 + (i % 3) * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                whileHover={{ scale: 1.15 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
