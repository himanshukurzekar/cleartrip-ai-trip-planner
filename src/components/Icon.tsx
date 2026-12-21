import { ICONS, type IconName } from "@/lib/icons";

export function Icon({ n, s = 16, c = "#1a1a1a", className = "" }: { n: IconName; s?: number; c?: string; className?: string }) {
  const i = ICONS[n];
  return (
    <svg
      width={s}
      height={s}
      viewBox={i.vb}
      fill="none"
      aria-hidden
      className={"shrink-0 " + className}
      style={{ color: c }}
      dangerouslySetInnerHTML={{ __html: i.html }}
    />
  );
}
