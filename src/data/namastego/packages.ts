export interface Package { name: string; tagline: string; items: string[]; featured?: boolean }
export const packages: Package[] = [
  { name: "Starter Guidance", tagline: "Find out where you stand", items: ["Profile assessment", "University discovery across countries", "Basic admission roadmap", "One counselling session"] },
  { name: "Professional Guidance", tagline: "A clear plan to apply", items: ["Personalised university shortlist", "Admission requirements review", "Application timeline", "Test plan (GMAT, GRE, IELTS, TOEFL)", "Funding guidance", "Regular counselling sessions"] },
  { name: "Premium Guidance", tagline: "Full application support", featured: true, items: ["Everything in Professional", "Essay and CV review", "Recommendation planning", "Interview preparation", "Scholarship and funding research", "Support until decisions"] },
  { name: "Personal Support", tagline: "We stay with you all the way", items: ["Dedicated support coordinator", "One-to-one sessions", "Visa referral and pre-departure briefing", "Help with housing, travel and arrival", "Parent updates for younger students", "Application milestone tracking"] },
];
