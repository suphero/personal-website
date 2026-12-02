import type { ReactNode } from "react";

type Props = {
  kicker: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export default function PageHeader({ kicker, title, description, action }: Props) {
  return (
    <header className="flex flex-col gap-8 pt-16 pb-10 md:flex-row md:items-end md:justify-between md:pt-20 md:pb-14">
      <div className="flex flex-col gap-3.5">
        <p className="text-sm font-semibold text-primary">{kicker}</p>
        <h1 className="text-4xl leading-[1.05] font-bold tracking-tight text-foreground md:text-[56px]">
          {title}
        </h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-muted-foreground md:text-[19px]">
          {description}
        </p>
      </div>
      {action}
    </header>
  );
}
