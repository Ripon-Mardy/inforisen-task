import type { ReactNode } from "react";
import { Reveal } from "@/components/sections/motion";

/** The sparkle row + tag + mono heading + body copy pattern used across sections. */
export default function SectionHeading({
  tag,
  title,
  children,
  className = "",
  maxW = "max-w-[885px]",
  sparkles = true,
  align = "center",
}: {
  tag: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  maxW?: string;
  sparkles?: boolean;
  align?: "center" | "left";
}) {
  const left = align === "left";
  const items = left ? "items-center text-center lg:items-start lg:text-left" : "items-center text-center";
  return (
    <Reveal className={`flex w-full flex-col gap-2 ${items} ${left ? "" : "mx-auto"} ${maxW} ${className}`}>
      <div className={`flex flex-col gap-2 ${left ? "items-center lg:items-start" : "items-center"}`}>
        {sparkles && <Sparkles />}
        <span className="tag">{tag}</span>
      </div>
      <div className={`flex flex-col gap-4 ${left ? "items-center lg:items-start" : "items-center"}`}>
        <h2 className="font-mono text-[22px] leading-[1.4] font-medium tracking-[-0.04em] text-snow text-balance sm:text-[28px]">
          {title}
        </h2>
        {children && (
          <div className="max-w-[800px] text-[14px] leading-[1.5] font-medium text-body">{children}</div>
        )}
      </div>
    </Reveal>
  );
}

export function Sparkles() {
  const items = [
    { s: 10, f: "s10" },
    { s: 20, f: "s20" },
    { s: 30, f: "s30" },
    { s: 20, f: "s20" },
    { s: 10, f: "s10" },
  ];
  return (
    <div className="flex items-center gap-0.5" aria-hidden>
      {items.map((it, i) => (
        <img           loading="lazy" key={i}
          src={`/img/sparkle/${it.f}.svg`}
          alt=""
          width={it.s}
          height={it.s}
          className=""
          style={{ animationDelay: `${Math.abs(2 - i) * 0.35}s` }}
        />
      ))}
    </div>
  );
}

export function GlowLine() {
  return (
    <div
      aria-hidden
      className="h-px w-full bg-[linear-gradient(90deg,transparent,#ff7700_50%,transparent)] shadow-[0_4px_16px_0_#c8a15d]"
    />
  );
}
