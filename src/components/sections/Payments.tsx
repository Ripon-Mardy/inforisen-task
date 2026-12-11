"use client";

import { motion } from "motion/react";
import Arrow from "@/components/sections/Arrow";
import SectionHeading from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/motion";

/* ───────── PaymentMethods ───────── */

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

export function PaymentMethods() {
  return (
    <section className="relative mt-20 lg:mt-37.5">
      <div className="container-x flex flex-col items-center">
        <div className="flex flex-col items-center gap-8">
          <SectionHeading
            tag="Payment Methods"
            title={
              <>
                <span className="text-brand">
                  10+ Payment Methods Available
                </span>
                <br />
                For International User and Local Users
              </>
            }
          >
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
            Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted.
            <br className="hidden md:block" /> Every transaction is verified
            through Pay Station and EPS gateways.
          </SectionHeading>
          <Reveal delay={0.1}>
            <a href="#" className="btn-primary group">
              Create An Account
              <Arrow />
            </a>
          </Reveal>
        </div>

        {/* Orbit of payment logos (1400 x 524 in design) */}
        <div className="relative mt-6 aspect-1400/524 w-full max-w-350 @container [--u:calc(100cqw/1400)] md:mt-0">
          <motion.img
            loading="lazy"
            src="/img/paymethods/arcs.svg"
            alt=""
            aria-hidden
            className="absolute left-0 w-full"
            style={{ top: u(-26), height: u(484) }}
            initial={{ opacity: 0, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
              style={{
                left: u(l.x - 14),
                top: u(l.y - 14),
                width: u(109),
                height: u(109),
              }}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 14,
                delay: 0.2 + i * 0.07,
              }}
            >
              <motion.img
                loading="lazy"
                src={`/img/paymethods/${l.src}.webp`}
                alt={l.label}
                title={l.label}
                className="size-full cursor-pointer"
                whileHover={{ scale: 1.05 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Payments ───────── */

const PAY_STATION = [
  "Visa",
  "Mastercard",
  "American Express",
  "UnionPay",
  "bKash",
  "Nagad",
  "Rocket",
  "Upay",
  "OK Wallet",
  "Tap",
  "Islamic Wallet",
  "CellFin",
  "MTB",
  "CityTouch",
  "Dmoney",
  "MCash",
];
const EPS = [
  "Visa",
  "Mastercard",
  "American Express",
  "DBBL Nexus",
  "UnionPay",
  "Rocket",
  "OK Wallet",
  "bKash",
  "Tap",
  "MeghnaPay",
  "Nagad",
  "MCash",
  "Upay",
  "CellFin",
];

function Tile({
  n,
  label,
  i,
  wide,
}: {
  n: number;
  label: string;
  i: number;
  wide?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: (i % 8) * 0.05,
      }}
      whileHover={{ y: -3 }}
      className={`group relative overflow-hidden rounded-xl ${wide ? "aspect-178.5/100" : "aspect-155/100"}`}
    >
      <img
        loading="lazy"
        src={`/img/payments/tile${String(n).padStart(2, "0")}.webp`}
        alt={label}
        title={label}
        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-brand/0 transition-shadow duration-300 ring-inset group-hover:ring-brand group-hover:shadow-[0_0_24px_rgba(255,138,61,0.35)]" />
    </motion.div>
  );
}

export function Payments() {
  return (
    <section className="relative mt-24 lg:mt-37.5">
      <div className="container-x flex flex-col gap-24 lg:gap-37.5">
        {/* Pay Station */}
        <div className="relative rounded-[20px] border-2 border-brand p-4 pt-10 sm:p-10">
          <div className="absolute -top-15.5 left-6 h-21.75 w-52.5 rounded-2xl bg-black sm:left-30">
            <img
              loading="lazy"
              src="/img/payments/paystation.webp"
              alt="Verified by Pay Station"
              className="size-full"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-x-3 lg:gap-y-10">
            {PAY_STATION.map((l, i) => (
              <Tile key={i} n={i + 1} label={l} i={i} />
            ))}
          </div>
        </div>

        {/* EPS */}
        <div className="relative rounded-[20px] border-2 border-brand bg-black p-4 pt-12 sm:p-10">
          <div className="absolute -top-19.5 left-4 h-27 w-[min(410px,calc(100%-32px))] sm:left-30">
            <img
              loading="lazy"
              src="/img/payments/eps.webp"
              alt="Pay with EPS"
              className="size-full object-contain object-left"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-3 lg:gap-y-10">
            {EPS.map((l, i) => (
              <Tile key={i} n={i + 17} label={l} i={i} wide />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
