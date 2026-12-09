import type { ExperienceEntry } from "@/lib/types";

/**
 * Career timeline — newest first.
 * Add previous companies by appending entries. `title` and `period` stay null
 * until you confirm them; the UI hides empty fields.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Acun Medya",
    title: null, // e.g. { en: "Production Operations ...", tr: "..." }
    period: null, // e.g. "2024 — Present"
    location: { en: "Dominican Republic", tr: "Dominik Cumhuriyeti" },
    summary: {
      en: "International television production operations on the Survivor and Exatlon projects — coordinating cross-functional teams, planning operations and improving the workflows behind large-scale productions.",
      tr: "Survivor ve Exatlon projelerinde uluslararası televizyon prodüksiyon operasyonları — fonksiyonlar arası ekip koordinasyonu, operasyonel planlama ve büyük ölçekli prodüksiyonların arkasındaki iş akışlarının iyileştirilmesi.",
    },
    areas: [
      { en: "International Production Operations", tr: "Uluslararası Prodüksiyon Operasyonları" },
      { en: "Survivor", tr: "Survivor" },
      { en: "Exatlon", tr: "Exatlon" },
      { en: "Production Team Coordination", tr: "Prodüksiyon Ekip Koordinasyonu" },
      { en: "Operational Planning", tr: "Operasyonel Planlama" },
      { en: "Business Process Improvement", tr: "İş Süreci İyileştirme" },
      { en: "Digital Transformation", tr: "Dijital Dönüşüm" },
      { en: "Internal Workflow Automation", tr: "Kurum İçi İş Akışı Otomasyonu" },
    ],
  },
];
