/** Arrow-up-right icon used on most CTAs (nudges on hover when inside a `.group`). */
export default function Arrow({ orange = false }: { orange?: boolean }) {
  return (
    <img       loading="lazy" src={orange ? "/img/icons/arrow-orange.svg" : "/img/icons/arrow-up-right.svg"}
      alt=""
      width={16}
      height={16}
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  );
}
