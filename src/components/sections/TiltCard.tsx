import type { CSSProperties, ReactNode } from "react";

export default function TiltCard({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  max?: number;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
