export type Role = {
  key: string; // çeviri anahtarı → experiences.<key>
  dateStart: string; // "YYYY-MM"
  dateEnd?: string; // "YYYY-MM"; yoksa devam ediyor
};

export type Company = {
  key: string; // çeviri anahtarı → companies.<key>
  name: string; // dile bağımsız marka adı
  url: string;
  logo: string; // /public altındaki yol
  roles: Role[]; // en yeniden eskiye
};

export const companies: Company[] = [
  {
    key: "ozan",
    name: "Ozan Elektronik Para",
    url: "https://www.ozan.com",
    logo: "/logos/ozan.png",
    roles: [
      { key: "ozan_lead", dateStart: "2024-02" },
      { key: "ozan_senior", dateStart: "2022-12", dateEnd: "2024-02" },
    ],
  },
  {
    key: "akbank",
    name: "Akbank",
    url: "https://www.akbank.com",
    logo: "/logos/akbank.jpg",
    roles: [
      { key: "akbank_architect", dateStart: "2022-10", dateEnd: "2022-12" },
      { key: "akbank", dateStart: "2020-11", dateEnd: "2022-10" },
    ],
  },
  {
    key: "dogus",
    name: "Doğuş Technology",
    url: "https://www.d-teknoloji.com.tr",
    logo: "/logos/dogus.png",
    roles: [
      { key: "dogus_senior", dateStart: "2019-02", dateEnd: "2020-10" },
      { key: "dogus_specialist", dateStart: "2015-07", dateEnd: "2019-01" },
      { key: "dogus_engineer", dateStart: "2013-07", dateEnd: "2015-06" },
    ],
  },
];

export const latestRole = (company: Company) => company.roles[0];
export const isCurrent = (company: Company) => !company.roles[0].dateEnd;

/** "2022 – 2024" style year span; the end is undefined while the role is ongoing. */
export function companyYears(company: Company): { start: string; end?: string } {
  const start = company.roles[company.roles.length - 1].dateStart.slice(0, 4);
  const end = company.roles[0].dateEnd?.slice(0, 4);
  return { start, end };
}

/** B.Sc. at İTÜ (dates from the CV repo). */
export const education = {
  url: "https://www.itu.edu.tr",
  logo: "/logos/itu.png",
  dateStart: "2006-09",
  dateEnd: "2011-07",
};
