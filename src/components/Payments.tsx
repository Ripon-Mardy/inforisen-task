"use client";

import { motion } from "motion/react";

const PAY_STATION = [
  "Visa", "Mastercard", "American Express", "UnionPay", "bKash", "Nagad", "Rocket", "Upay",
  "OK Wallet", "Tap", "Islamic Wallet", "CellFin", "MTB", "CityTouch", "Dmoney", "MCash",
];
const EPS = [
  "Visa", "Mastercard", "American Express", "DBBL Nexus", "UnionPay", "Rocket", "OK Wallet",
  "bKash", "Tap", "MeghnaPay", "Nagad", "MCash", "Upay", "CellFin",
];

function Tile({ n, label, i, wide }: { n: number; label: string; i: number; wide?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: (i % 8) * 0.05 }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-[12px] ${wide ? "aspect-[178.5/100]" : "aspect-[155/100]"}`}
    >
      <img         loading="lazy" src={`/img/payments/tile${String(n).padStart(2, "0")}.webp`}
        alt={label}
        title={label}
        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="pointer-events-none absolute inset-0 rounded-[12px] ring-1 ring-brand/0 transition-[box-shadow] duration-300 ring-inset group-hover:ring-brand group-hover:shadow-[0_0_24px_rgba(255,138,61,0.35)]" />
    </motion.div>
  );
}

export default function Payments() {
  return (
    <section className="relative mt-24 lg:mt-[150px]">
      <div className="container-x flex flex-col gap-24 lg:gap-[150px]">
        {/* Pay Station */}
        <div className="relative rounded-[20px] border-2 border-brand p-4 pt-10 sm:p-10">
          <div className="absolute -top-[62px] left-6 h-[87px] w-[210px] rounded-[16px] bg-black sm:left-[120px]">
            <img  loading="lazy" src="/img/payments/paystation.webp" alt="Verified by Pay Station" className="size-full" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-x-3 lg:gap-y-10">
            {PAY_STATION.map((l, i) => (
              <Tile key={i} n={i + 1} label={l} i={i} />
            ))}
          </div>
        </div>

        {/* EPS */}
        <div className="relative rounded-[20px] border-2 border-brand bg-black p-4 pt-12 sm:p-10">
          <div className="absolute -top-[78px] left-4 h-[108px] w-[min(410px,calc(100%-32px))] sm:left-[120px]">
            <img  loading="lazy" src="/img/payments/eps.webp" alt="Pay with EPS" className="size-full object-contain object-left" />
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
