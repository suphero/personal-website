import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "nav";
  id?: string;
}) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-24 ${className}`}>
      {children}
    </Tag>
  );
}
