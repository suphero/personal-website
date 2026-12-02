import Image from "next/image";
import type { LucideIcon } from "lucide-react";

type Props = {
  src?: string;
  /** Shown when there is no logo image. */
  fallback: LucideIcon;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { box: "size-10 rounded-[10px]", px: 40, glyph: "size-[18px]" },
  md: { box: "size-12 rounded-xl", px: 48, glyph: "size-5" },
  lg: { box: "size-14 rounded-[14px]", px: 56, glyph: "size-6" },
};

export default function LogoTile({ src, fallback: Fallback, size = "sm" }: Props) {
  const s = sizes[size];
  return (
    <span
      className={`${s.box} relative grid shrink-0 place-items-center overflow-hidden border border-border bg-white`}
    >
      {src ? (
        <Image src={src} alt="" width={s.px} height={s.px} className="size-full object-cover" />
      ) : (
        <span className="grid size-full place-items-center bg-secondary">
          <Fallback className={`${s.glyph} text-muted-foreground`} aria-hidden />
        </span>
      )}
    </span>
  );
}
