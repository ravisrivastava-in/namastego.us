// Starter directory. Verify every detail on the official site before relying on it.
export interface University {
  name: string;
  school: string;
  country: string;
  region: "North America" | "Europe" | "Asia";
  city: string;
  ivy?: boolean;
  mba: string; // what to show about the MBA
  format?: string;
  url: string;
}

export const universities: University[] = [
  { name: "Harvard University", school: "Harvard Business School", country: "USA", region: "North America", city: "Boston, MA", ivy: true, mba: "Full-time MBA", format: "2 years", url: "https://www.hbs.edu" },
  { name: "University of Pennsylvania", school: "The Wharton School", country: "USA", region: "North America", city: "Philadelphia, PA", ivy: true, mba: "Full-time MBA", format: "2 years", url: "https://www.wharton.upenn.edu" },
  { name: "Columbia University", school: "Columbia Business School", country: "USA", region: "North America", city: "New York, NY", ivy: true, mba: "Full-time MBA (August and January intakes)", url: "https://business.columbia.edu" },
  { name: "Dartmouth College", school: "Tuck School of Business", country: "USA", region: "North America", city: "Hanover, NH", ivy: true, mba: "Full-time MBA", format: "2 years", url: "https://www.tuck.dartmouth.edu" },
  { name: "Cornell University", school: "Johnson Graduate School of Management", country: "USA", region: "North America", city: "Ithaca, NY", ivy: true, mba: "Full-time MBA (1-year and 2-year options)", url: "https://www.johnson.cornell.edu" },
  { name: "Yale University", school: "Yale School of Management", country: "USA", region: "North America", city: "New Haven, CT", ivy: true, mba: "Full-time MBA", format: "2 years", url: "https://som.yale.edu" },
  { name: "Princeton University", school: "No business school", country: "USA", region: "North America", city: "Princeton, NJ", ivy: true, mba: "No MBA. Offers a Master in Finance (Bendheim Center for Finance) and other graduate degrees", url: "https://www.princeton.edu" },
  { name: "Brown University", school: "No business school", country: "USA", region: "North America", city: "Providence, RI", ivy: true, mba: "No full-time MBA. Offers the IE Brown Executive MBA with IE Business School", url: "https://www.brown.edu" },
  { name: "Stanford University", school: "Stanford Graduate School of Business", country: "USA", region: "North America", city: "Stanford, CA", mba: "Full-time MBA", format: "2 years", url: "https://www.gsb.stanford.edu" },
  { name: "Massachusetts Institute of Technology", school: "MIT Sloan School of Management", country: "USA", region: "North America", city: "Cambridge, MA", mba: "Full-time MBA", format: "2 years", url: "https://mitsloan.mit.edu" },
  { name: "University of Chicago", school: "Booth School of Business", country: "USA", region: "North America", city: "Chicago, IL", mba: "Full-time MBA", url: "https://www.chicagobooth.edu" },
  { name: "Northwestern University", school: "Kellogg School of Management", country: "USA", region: "North America", city: "Evanston, IL", mba: "Full-time MBA (1-year and 2-year options)", url: "https://www.kellogg.northwestern.edu" },
  { name: "University of Toronto", school: "Rotman School of Management", country: "Canada", region: "North America", city: "Toronto", mba: "Full-time MBA", url: "https://www.rotman.utoronto.ca" },
  { name: "Western University", school: "Ivey Business School", country: "Canada", region: "North America", city: "London, Ontario", mba: "Full-time MBA", url: "https://www.ivey.uwo.ca" },
  { name: "London Business School", school: "London Business School", country: "UK", region: "Europe", city: "London", mba: "Full-time MBA", url: "https://www.london.edu" },
  { name: "University of Oxford", school: "Saïd Business School", country: "UK", region: "Europe", city: "Oxford", mba: "Full-time MBA", format: "1 year", url: "https://www.sbs.ox.ac.uk" },
  { name: "University of Cambridge", school: "Judge Business School", country: "UK", region: "Europe", city: "Cambridge", mba: "Full-time MBA", format: "1 year", url: "https://www.jbs.cam.ac.uk" },
  { name: "INSEAD", school: "INSEAD", country: "France", region: "Europe", city: "Fontainebleau (also Singapore)", mba: "Full-time MBA", format: "10 months", url: "https://www.insead.edu" },
  { name: "HEC Paris", school: "HEC Paris", country: "France", region: "Europe", city: "Paris", mba: "Full-time MBA", url: "https://www.hec.edu" },
  { name: "IESE Business School", school: "IESE Business School", country: "Spain", region: "Europe", city: "Barcelona", mba: "Full-time MBA", url: "https://www.iese.edu" },
  { name: "IE University", school: "IE Business School", country: "Spain", region: "Europe", city: "Madrid", mba: "International MBA", url: "https://www.ie.edu" },
  { name: "IMD", school: "IMD Business School", country: "Switzerland", region: "Europe", city: "Lausanne", mba: "Full-time MBA", format: "1 year", url: "https://www.imd.org" },
  { name: "Erasmus University Rotterdam", school: "Rotterdam School of Management", country: "Netherlands", region: "Europe", city: "Rotterdam", mba: "Full-time MBA", url: "https://www.rsm.nl" },
  { name: "Mannheim Business School", school: "Mannheim Business School", country: "Germany", region: "Europe", city: "Mannheim", mba: "Full-time MBA", url: "https://www.mannheim-business-school.com" },
  { name: "ESMT Berlin", school: "ESMT Berlin", country: "Germany", region: "Europe", city: "Berlin", mba: "Full-time MBA", url: "https://esmt.berlin" },
  { name: "Trinity College Dublin", school: "Trinity Business School", country: "Ireland", region: "Europe", city: "Dublin", mba: "Full-time MBA", url: "https://www.tcd.ie" },
  { name: "National University of Singapore", school: "NUS Business School", country: "Singapore", region: "Asia", city: "Singapore", mba: "Full-time MBA", format: "17 months", url: "https://mba.nus.edu.sg" },
  { name: "Nanyang Technological University", school: "Nanyang Business School", country: "Singapore", region: "Asia", city: "Singapore", mba: "Full-time MBA", url: "https://www.ntu.edu.sg" },
  { name: "Hong Kong University of Science and Technology", school: "HKUST Business School", country: "Hong Kong", region: "Asia", city: "Hong Kong", mba: "Full-time MBA", url: "https://hkust.edu.hk" },
  { name: "The University of Hong Kong", school: "HKU Business School", country: "Hong Kong", region: "Asia", city: "Hong Kong", mba: "Full-time MBA", url: "https://www.hku.hk" },
  { name: "Hitotsubashi University", school: "Hitotsubashi ICS", country: "Japan", region: "Asia", city: "Tokyo", mba: "MBA in International Business", url: "https://www.hit-u.ac.jp" },
  { name: "KAIST", school: "KAIST College of Business", country: "South Korea", region: "Asia", city: "Seoul", mba: "Full-time MBA", url: "https://www.kaist.ac.kr" },
  { name: "Asia School of Business", school: "Asia School of Business", country: "Malaysia", region: "Asia", city: "Kuala Lumpur", mba: "Full-time MBA (in collaboration with MIT Sloan)", url: "https://asb.edu.my" },
];
