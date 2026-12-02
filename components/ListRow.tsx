import type { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  href?: string;
};

export default function ListRow({ icon, title, subtitle, meta, href }: Props) {
  const body = (
    <>
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-foreground">{title}</span>
        {subtitle && <span className="block text-sm text-muted-foreground">{subtitle}</span>}
      </span>
      {meta && <span className="shrink-0 text-right text-sm text-muted-foreground">{meta}</span>}
    </>
  );
  const inner = "flex items-center gap-3.5 py-3.5";
  return (
    <div className="border-t border-border">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${inner} -mx-2 rounded-lg px-2 transition-colors hover:bg-secondary`}
        >
          {body}
        </a>
      ) : (
        <div className={inner}>{body}</div>
      )}
    </div>
  );
}
