export const SITE = "https://cdrwritersaustralia.wasmer.app";
export const MAIN = "https://cdrwritersaustralia.org/";
export const APK = "https://cdrwritersaustralia.org/wp-content/themes/cdrwa/assets/app/android/cdrwritersaustralia.apk";
export const EMAIL = "contact@cdrwritersaustralia.org";
export const ADDRESS = "120 Arthur St, North Sydney NSW 2060";
export const MAP = "https://www.google.com/maps/place/CDR+Writers+Australia/@-33.8387961,151.2073926,689m/data=!3m2!1e3!4b1!4m12!1m5!8m4!1e4!2s106126286271941071950!3m1!1e1!3m5!1s0x6b12af0011a357b7:0xbd8da831d47ceb69!8m2!3d-33.8388006!4d151.2099675!16s%2Fg%2F11vx4gbnrk";
export type Link = [label: string, url: string];
export type Group = { title: string; links: Link[] };

export const phones: Link[] = [
  ["Australia +61 2 9191 7405", "tel:+61291917405"],
  ["New Zealand +64 9 887 9053", "tel:+6498879053"],
  ["Canada +1 647 600 9575", "tel:+16476009575"],
  ["India +91 96505 72343", "tel:+919650572343"],
];
export const contacts: Link[] = [
  ...phones,
  ["WhatsApp +61 29 191 7405", "https://wa.me/61291917405"],
  [EMAIL, `mailto:${EMAIL}`],
  ["Discord", "https://discord.gg/WS3kreSfzg"],
  [ADDRESS, MAP],
];
export const apps: Link[] = [
  ["Install the Android APK", APK],
  ["Official download page", `${MAIN}#download`],
  ["APKPure", "https://apkpure.com/p/org.cdrwritersaustralia.app"],
  ["AppsAPK", "https://www.appsapk.com/cdr-writers-australia/"],
  ["Product Hunt", "https://www.producthunt.com/products/cdr-writers-australia"],
];
const host = (u: string): Link => [u.replace("https://", "").replace(/\/$/, ""), u];
export const websites: Group[] = [
  { title: "Main website and parent brand", links: [MAIN, "https://cdraustralia.org/"].map(host) },
  { title: "Sister companies", links: ["https://AustraliaCDRHelp.Com/", "https://CDRReport.Net/", "https://Ka02Assessment.Co.Nz/", "https://ACSAustralia.Org/"].map(host) },
  { title: "Our other websites", links: ["runasp.net", "tryasp.net", "flyasp.net", "netlify.app", "nicepage.io", "lovable.app", "vercel.app", "doasp.net", "wasmer.app"].map((d) => host(`https://cdrwritersaustralia.${d}`)).concat([host("https://cdr-writers-australia.github.io")]) },
];
const issuu = "https://issuu.com/cdrwritersaustralia";
const serve = "https://www.slideserve.com/cdrwritersaustralia";
export const listings: Group[] = [
  { title: "Reviews and ratings", links: [
    ["Google reviews", MAP],
    ["Trustpilot", "https://www.trustpilot.com/review/cdrwritersaustralia.org"],
    ["Trustindex", "https://www.trustindex.io/reviews/cdrwritersaustralia.org"],
    ["RealReviews", "https://realreviews.io/reviews/cdrwritersaustralia.org"],
  ] },
  { title: "Business listings", links: [
    ["Google Business Profile", MAP],
    ["Local Business Guide", "https://www.localbusinessguide.com.au/business/cdr-writers-australia-1cdr-writers-australia-2cdr-writers-australia-3/"],
    ["Hotfrog", "https://www.hotfrog.com.au/company/AaJ5b9kPcpqlVDLF-E-Kww/cdr-writers-australia/north-sydney/writing-publishing"],
    ["MapQuest", "https://www.mapquest.com/au/new-south-wales/cdr-writers-australia-795447506"],
    ["Prime Business Listing", "https://primebusinesslisting.com/listing/cdr-writers-australia/"],
    ["NZ SB Directory", "https://www.nzsbdirectory.co.nz/listing/cdrwritersaustralia.html"],
  ] },
  { title: "Press release", links: [["IssueWire", "https://www.issuewire.com/cdr-writers-australia-launches-as-cdraustraliaorgs-authorized-cdr-writing-company-1883740546599525"]] },
  { title: "Presentations", links: [
    ["Verify before you trust: warning for engineers", `${serve}/verify-before-you-trust-cdr-writers-australia-warning-for-engineers`],
    ["CDR rejected: reasons, fixes and next steps", `${serve}/cdr-rejected-reasons-fixes-and-next-steps`],
    ["Verify before you pay: lookalike website scams", "https://www.slideshare.net/slideshow/cdr-writers-australia-verify-before-you-pay-to-avoid-lookalike-websites-scams/289670713"],
    ["Our launch announcement", `${serve}/cdr-writers-australia-launches-as-an-authorized-cdr-writing-company`],
  ] },
  { title: "PDF guides", links: [
    ["Launch of the CDR writing app", `${issuu}/docs/cdr_writers_australia_launches_as_cdr_writing_app_`],
    ["Avoid CDR rejection: common reasons and fixes", "https://www.slideshare.net/slideshow/avoid-cdr-rejection-common-reasons-and-fixes/289717681"],
    ["CDR mistakes to avoid", `${issuu}/docs/a_guide_to_cdr_mistakes_to_avoid_cdr_rejection_by_`],
  ] },
];
export const socials: Link[] = [
  ["Facebook", "https://www.facebook.com/CDRWritersAustraliaApp"],
  ["Instagram", "https://www.instagram.com/cdrwritersaustraliaapp"],
  ["LinkedIn", "https://www.linkedin.com/company/cdrwritersaustraliaapp"],
  ["X", "https://x.com/CDRWritersAuApp"],
  ["YouTube", "https://www.youtube.com/@CDR.Writers.Australia"],
  ["Pinterest", "https://au.pinterest.com/cdrwritersaustralia"],
  ["Quora", "https://www.quora.com/profile/CDR-Writers-Australia-4"],
  ["Medium", "https://medium.com/@cdr.writers.australia"],
  ["SlideShare", "https://www.slideshare.net/cdrwritersaustraliao"],
  ["SlideServe", serve],
  ["Issuu", issuu],
];
export const faqs: [string, string][] = [
  ["What is a CDR used for?", "Skilled migration (PR, 189, 190, temporary and provisional visas), accreditation of overseas qualifications, and registration or career steps such as CPEng, NER and state registration."],
  ["Who is this service for?", "Professional Engineers, Engineering Technologists, Engineering Associates and Engineering Managers."],
  ["What can you help with?", "Fresh CDR writing, CDR audits and improving a rejected CDR."],
  ["Do you help with the rest of the application?", "Yes: career episodes, summary statement, CPD record and evidence, migration consultancy, and Engineers Australia portal submission."],
  ["How do I get the app?", "Install the Android APK from this site, or use the official download page or APKPure."],
  ["How do I know a website is really yours?", `Check it against our Websites page, or email ${EMAIL} before you pay.`],
];
