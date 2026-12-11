export interface Country {
  slug: string;
  name: string;
  region: "North America" | "Europe" | "Asia";
  why: string;
  mbaStyle: string;
  visaLabel: string;
  visaUrl: string;
}

export const countries: Country[] = [
  { slug: "usa", name: "United States", region: "North America", why: "Home of six Ivy League MBAs and most of the world's top-ranked business schools.", mbaStyle: "Mostly 2-year full-time MBAs with a summer internship.", visaLabel: "U.S. Department of State: student visas", visaUrl: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" },
  { slug: "canada", name: "Canada", region: "North America", why: "Close to the US job market, multicultural cities and established post-study work routes.", mbaStyle: "1-year and 2-year MBAs.", visaLabel: "Government of Canada: study permit", visaUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html" },
  { slug: "uk", name: "United Kingdom", region: "Europe", why: "World-famous universities and shorter programmes that cut total cost.", mbaStyle: "Many 1-year MBAs; London Business School runs longer formats.", visaLabel: "GOV.UK: Student visa", visaUrl: "https://www.gov.uk/student-visa" },
  { slug: "france", name: "France", region: "Europe", why: "INSEAD and HEC Paris, with strong links to European and global employers.", mbaStyle: "Intensive 10 to 18 month MBAs.", visaLabel: "Campus France", visaUrl: "https://www.campusfrance.org/en" },
  { slug: "spain", name: "Spain", region: "Europe", why: "IESE and IE, highly international classes and an attractive cost of living.", mbaStyle: "1-year and longer full-time MBAs.", visaLabel: "Spain Ministry of Foreign Affairs", visaUrl: "https://www.exteriores.gob.es" },
  { slug: "germany", name: "Germany", region: "Europe", why: "Europe's largest economy, strong industry links and comparatively moderate fees.", mbaStyle: "Mostly 1-year full-time MBAs.", visaLabel: "Make it in Germany (official portal)", visaUrl: "https://www.make-it-in-germany.com/en/" },
  { slug: "netherlands", name: "Netherlands", region: "Europe", why: "English-friendly, central location and a strong trade and logistics economy.", mbaStyle: "1-year full-time MBAs.", visaLabel: "IND (Immigration and Naturalisation Service)", visaUrl: "https://ind.nl/en" },
  { slug: "switzerland", name: "Switzerland", region: "Europe", why: "Small, senior classes and strong ties to global companies and finance.", mbaStyle: "1-year MBAs, such as IMD.", visaLabel: "State Secretariat for Migration (SEM)", visaUrl: "https://www.sem.admin.ch" },
  { slug: "ireland", name: "Ireland", region: "Europe", why: "English-speaking EU country and European base for many tech and pharma firms.", mbaStyle: "1-year full-time MBAs.", visaLabel: "Irish Immigration Service", visaUrl: "https://www.irishimmigration.ie" },
  { slug: "singapore", name: "Singapore", region: "Asia", why: "Asia's business hub, safe, English-speaking and close to India.", mbaStyle: "12 to 17 month MBAs; INSEAD also has a campus here.", visaLabel: "ICA: Student's Pass", visaUrl: "https://www.ica.gov.sg" },
  { slug: "hong-kong", name: "Hong Kong", region: "Asia", why: "Finance centre with direct access to Greater China markets.", mbaStyle: "12 to 18 month MBAs.", visaLabel: "Hong Kong Immigration Department", visaUrl: "https://www.immd.gov.hk" },
  { slug: "japan", name: "Japan", region: "Asia", why: "Advanced economy with growing English-taught business programmes.", mbaStyle: "English-taught MBAs at selected universities.", visaLabel: "Ministry of Foreign Affairs of Japan: visas", visaUrl: "https://www.mofa.go.jp/j_info/visit/visa/" },
  { slug: "south-korea", name: "South Korea", region: "Asia", why: "Global tech and manufacturing brands, with scholarships for international students.", mbaStyle: "English-taught MBAs at leading universities.", visaLabel: "Study in Korea (government portal)", visaUrl: "https://www.studyinkorea.go.kr" },
  { slug: "malaysia", name: "Malaysia", region: "Asia", why: "Lower living costs and quality programmes close to India.", mbaStyle: "1-year and longer MBAs.", visaLabel: "Education Malaysia Global Services", visaUrl: "https://educationmalaysia.gov.my" },
];
