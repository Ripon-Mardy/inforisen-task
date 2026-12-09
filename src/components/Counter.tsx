"use client";

import { CountUp, Stagger, StaggerItem, Reveal } from "./motion";
import TiltCard from "./TiltCard";

type Stat = { label: string; value: string; icon: string; w: number; inset: string; flip?: boolean };

const ROW1: Stat[] = [
  { label: "Total Active Users", value: "13,485", icon: "active-users", w: 62, inset: "9.37% 4.22% 19.89% 2.87%" },
  { label: "Total Services", value: "4,298", icon: "support", w: 50, inset: "0", flip: true },
  { label: "Total Users", value: "13,590", icon: "users", w: 50, inset: "9.37% 5.21% 19.89% 5.21%" },
  { label: "Total Orders", value: "13,90,199", icon: "clipboard", w: 50, inset: "0 10.72%", flip: true },
];
const ROW2: Stat[] = [
  { label: "Total Completed Orders", value: "11,09,869", icon: "package", w: 50, inset: "4.68% 4.73% 4.68% 4.69%" },
  { label: "Total Ticket", value: "10,561", icon: "ticket", w: 50, inset: "8.37% 2.08% 8.33% 2.08%", flip: true },
];

function StatCard({ s }: { s: Stat }) {
  return (
    <TiltCard
      className="relative flex h-[186px] w-full flex-col items-center rounded-[12px] pt-7 shadow-[0_0_0_1px_rgba(143,84,46,0.4),0_0_0_3px_#231f20,0_0_0_4px_rgba(143,84,46,0.8)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,138,61,0.6),0_0_0_3px_#231f20,0_0_0_4px_rgba(255,138,61,1),0_20px_60px_-10px_rgba(255,119,0,0.35)] sm:w-[327px]"
      style={{
        backgroundImage: `linear-gradient(${s.flip ? 233.35 : 126.66}deg, #231f20 18.8%, #1c1717 73.04%, #ff7700 125.63%)`,
      }}
    >
      <div className="relative h-[50px]" style={{ width: s.w }}>
        <div className="absolute" style={{ inset: s.inset }}>
          <img  loading="lazy" src={`/img/counter/${s.icon}.svg`} alt="" className="block size-full max-w-none" />
        </div>
      </div>
      <div className="mt-[22px] flex flex-col items-center gap-1 text-center">
        <p className="text-[14px] font-medium text-body capitalize">{s.label}</p>
        <p className="text-[28px] font-semibold text-brand tabular-nums">
          <CountUp value={s.value} />
        </p>
      </div>
    </TiltCard>
  );
}

export default function Counter() {
  return (
    <section className="relative overflow-hidden pt-16 pb-14 lg:pt-[133px] lg:pb-5">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img           loading="lazy" src="/img/counter/bg.svg"
          alt=""
          className="absolute top-1/2 left-1/2 h-[781px] w-[2240px] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      <div className="container-x relative flex flex-col items-center gap-[60px]">
        <Stagger className="flex w-full flex-col items-center gap-[31px]" gap={0.08}>
          <div className="grid w-full grid-cols-1 gap-[31px] sm:grid-cols-2 sm:justify-items-center xl:flex xl:w-auto xl:justify-center">
            {ROW1.map((s) => (
              <StaggerItem key={s.label} className="w-full sm:w-auto">
                <StatCard s={s} />
              </StaggerItem>
            ))}
          </div>
          <div className="grid w-full grid-cols-1 gap-[31px] sm:grid-cols-2 sm:justify-items-center xl:flex xl:w-auto xl:justify-center">
            {ROW2.map((s) => (
              <StaggerItem key={s.label} className="w-full sm:w-auto">
                <StatCard s={s} />
              </StaggerItem>
            ))}
          </div>
        </Stagger>

        <Reveal delay={0.2}>
          <a href="#" className="btn-primary group w-[280px]">
            Starting Prices
            <img               loading="lazy" src="/img/icons/arrow-up-right.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
