export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/suphero",
  github: "https://github.com/suphero",
  x: "https://x.com/suphero",
} as const;

export function cvUrl(locale: string): string {
  const file = locale === "tr" ? "HarunSokullu_tr.pdf" : "HarunSokullu_en.pdf";
  return `https://github.com/suphero/cv/releases/latest/download/${file}`;
}
