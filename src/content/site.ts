/**
 * Central personal/contact settings.
 * Replace the PLACEHOLDER values when ready — nothing else needs to change.
 */
export const site = {
  name: "Mert Kuzey Çetin",
  shortName: "MKÇ",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  location: { en: "Dominican Republic", tr: "Dominik Cumhuriyeti" },
  linkedin: "https://www.linkedin.com/in/mertkuzeycetin/",
  // PLACEHOLDER — replace with your GitHub profile URL
  github: "https://github.com/your-github",
  // PLACEHOLDER — replace with your public email address
  email: "hello@example.com",
  /** Put your CV at /public/cv/ and set the path, e.g. "/cv/Mert-Kuzey-Cetin-CV.pdf". Empty = button shows "soon". */
  cvUrl: "",
  /** Put your photo at /public/images/ and set the path, e.g. "/images/portrait.jpg". Empty = placeholder. */
  portrait: "",
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
  year: 2026,
};

export const focusAreas = [
  { en: "Production Operations", tr: "Prodüksiyon Operasyonları" },
  { en: "Project Management", tr: "Proje Yönetimi" },
  { en: "AI Automation", tr: "Yapay Zekâ Otomasyonu" },
  { en: "Digital Product Development", tr: "Dijital Ürün Geliştirme" },
  { en: "Business Process Optimization", tr: "İş Süreci Optimizasyonu" },
  { en: "Operational Strategy", tr: "Operasyonel Strateji" },
];
