import { Reveal } from "./motion";

/** Decorative stars positioned like the design (x/y relative to a 1920 artboard). */
const STARS = [
  { src: "s1", x: 996, y: 25, s: 14 },
  { src: "s2", x: 127, y: 328, s: 21 },
  { src: "s3", x: 495, y: 300, s: 56 },
  { src: "s4", x: 739, y: 189, s: 28 },
  { src: "s5", x: 249, y: 98, s: 16 },
  { src: "s4", x: 1133, y: 272, s: 28 },
  { src: "s1", x: 1428, y: 173, s: 14 },
  { src: "s1", x: 1780, y: 106, s: 14 },
];

export default function GlobalGrowth() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {STARS.map((s, i) => (
          <img             loading="lazy" key={i}
            src={`/img/stars/${s.src}.svg`}
            alt=""
            className="animate-twinkle absolute"
            style={{
              left: `${(s.x / 1920) * 100}%`,
              top: `${(s.y / 395) * 100}%`,
              width: s.s,
              height: s.s,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="container-x relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <Reveal className="flex flex-col gap-4 lg:max-w-[585px]">
          <span className="tag self-start">Global Leader in SMM</span>
          <div className="flex flex-col gap-2 font-mono">
            <h2 className="text-[26px] leading-[1.33] font-semibold tracking-[-0.04em] text-brand sm:text-[36px]">
              #1 Global Growth Platform
            </h2>
            <p className="text-[22px] leading-[1.4] font-medium tracking-[-0.04em] text-snow sm:text-[32px]">
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col items-start gap-6 lg:max-w-[584px]">
          <p className="text-[16px] leading-[1.5] font-medium text-body">
            We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by
            creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and
            pricing that actually leaves room for profit.
          </p>
          <a href="#" className="btn-primary group">
            Get In Touch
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
