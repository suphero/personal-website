export type Honor = {
  key: string; // çeviri anahtarı → awards.honors.<key>
  section: "fellowship" | "jury"; // hangi bölümde render edilecek
  organization: string; // kurum / organizatör (dile bağımsız marka adı)
  organizationUrl?: string;
  logo?: string; // /public altındaki yol; yoksa genel bir simge gösterilir
  date: string; // "YYYY" (üyelik) veya "YYYY-MM" (etkinlik)
  current?: boolean; // süregelen üyelik → "– Devam Ediyor / Present"
};

export const honors: Honor[] = [
  {
    key: "raptors_fellow",
    logo: "/logos/raptors.png",
    section: "fellowship",
    organization: "Hackathon Raptors",
    organizationUrl: "https://raptors.dev",
    date: "2026",
    current: true,
  },
  {
    key: "scrs_fellow",
    logo: "/logos/scrs.png",
    section: "fellowship",
    organization: "Soft Computing Research Society",
    organizationUrl: "https://scrs.in/scrs-fellow/1954",
    date: "2026",
    current: true,
  },
  {
    key: "ieee_member",
    logo: "/logos/ieee.jpg",
    section: "fellowship",
    organization: "IEEE",
    organizationUrl: "https://www.ieee.org",
    date: "2026",
    current: true,
  },
  {
    key: "sudo_make_world",
    logo: "/logos/sudomakeworld.png",
    section: "jury",
    organization: "sudo make world",
    organizationUrl: "https://sudomakeworld.com",
    date: "2026-03",
  },
  {
    key: "garage_inference",
    logo: "/logos/garageinference.png",
    section: "jury",
    organization: "Garage Inference",
    organizationUrl: "https://garageinference.com",
    date: "2026-05",
  },
  {
    key: "cursor_alttab",
    logo: "/logos/cursor.png",
    section: "jury",
    organization: "ALT+TAB & Cursor Istanbul",
    date: "2026-06",
  },
  {
    key: "ijtaia_reviewer",
    section: "jury",
    organization: "IJTAIA",
    date: "2026-01",
  },
];
