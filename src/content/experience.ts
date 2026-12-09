import type { ExperienceEntry } from "@/lib/types";

/**
 * Career timeline — newest first. Sourced from LinkedIn + CV (confirmed by Mert).
 * `title` / `period` stay null only when unconfirmed; the UI hides empty fields.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Acun Medya",
    title: { en: "Production Operations Responsible & Process Handler", tr: "Prodüksiyon Operasyon Sorumlusu & Süreç Yöneticisi" },
    period: "Aug 2025 — Present",
    location: { en: "La Romana, Dominican Republic", tr: "La Romana, Dominik Cumhuriyeti" },
    summary: {
      en: "International television production operations on the Survivor and Exatlon projects — forecasting and strategic planning, cost control, cross-functional coordination and the tools and processes behind large-scale productions.",
      tr: "Survivor ve Exatlon projelerinde uluslararası televizyon prodüksiyon operasyonları — tahminleme ve stratejik planlama, maliyet kontrolü, fonksiyonlar arası koordinasyon ve büyük ölçekli prodüksiyonların arkasındaki araç ve süreçler.",
    },
    areas: [
      { en: "International Production Operations", tr: "Uluslararası Prodüksiyon Operasyonları" },
      { en: "Survivor", tr: "Survivor" },
      { en: "Exatlon", tr: "Exatlon" },
      { en: "Project Forecasting & Strategic Planning", tr: "Proje Tahminleme & Stratejik Planlama" },
      { en: "Production Team Coordination", tr: "Prodüksiyon Ekip Koordinasyonu" },
      { en: "Business Process Improvement", tr: "İş Süreci İyileştirme" },
      { en: "Digital Transformation", tr: "Dijital Dönüşüm" },
      { en: "Internal Workflow Automation", tr: "Kurum İçi İş Akışı Otomasyonu" },
    ],
    responsibilities: [
      {
        en: "Short and mid-term operational forecasts from daily workflow data, team shifts and resource utilization across field and office.",
        tr: "Günlük iş akışı verileri, ekip vardiyaları ve saha/ofis kaynak kullanımından kısa ve orta vadeli operasyonel tahminler.",
      },
      {
        en: "Milestones and cost tracking per activity; PR–PO flow analysis and budget-request tracking integrated into strategic planning.",
        tr: "Faaliyet bazında kilometre taşları ve maliyet takibi; PR–PO akış analizi ve bütçe talep takibinin stratejik planlamaya entegrasyonu.",
      },
      {
        en: "Overseeing the production calendar financially, especially in peak season, and reporting spend and cash-flow needs to HQ.",
        tr: "Özellikle yoğun sezonda prodüksiyon takviminin finansal takibi ve harcama ile nakit akışı ihtiyaçlarının merkeze raporlanması.",
      },
      {
        en: "Technological improvements — ERP tools, digital forms, BI dashboards — to speed up production workflows and decisions.",
        tr: "Prodüksiyon iş akışlarını ve karar süreçlerini hızlandıran teknolojik iyileştirmeler — ERP araçları, dijital formlar, BI dashboard'ları.",
      },
      {
        en: "Visibility tools (daily budget trackers, shift efficiency reports) and early-warning tracking of materials, deployment and spend against KPIs.",
        tr: "Görünürlük araçları (günlük bütçe takipçileri, vardiya verimlilik raporları) ve malzeme, ekip ve harcamaların KPI'lara göre erken uyarı takibi.",
      },
      {
        en: "Standardized documentation and cross-department process integration with clear task ownership; onboarding central departments to forecast-vs-actual tracking.",
        tr: "Standart dokümantasyon ve net görev sahipliğiyle departmanlar arası süreç entegrasyonu; merkezi departmanların tahmin–gerçekleşen takibine dahil edilmesi.",
      },
    ],
  },
  {
    company: "Bilge Technologies",
    title: { en: "Application Developer", tr: "Uygulama Geliştirici" },
    period: "Aug 2024 — Dec 2024",
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: {
      en: "Android (Java) development for taxi POS devices and app-to-app application testing.",
      tr: "Taksi POS cihazları için Android (Java) geliştirme ve uygulamalar arası (app2app) test.",
    },
    areas: [],
  },
  {
    company: "Baykar",
    title: { en: "Network Engineer Intern", tr: "Ağ Mühendisi Stajyeri" },
    period: "Aug 2022 — Sep 2022",
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: { en: "Network engineering internship.", tr: "Ağ mühendisliği stajı." },
    areas: [],
  },
  {
    company: "BOBU",
    title: { en: "Software Developer Intern", tr: "Yazılım Geliştirici Stajyeri" },
    period: "Aug 2021 — Mar 2022",
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: {
      en: "Built a React + Firebase web app where users sign up, share experiences about game apps and get recommendations (Redux, reusable responsive components, unit tests). Also built a Unity 2D game for kids.",
      tr: "Kullanıcıların kaydolup oyun uygulamaları hakkında deneyim paylaştığı ve öneri aldığı React + Firebase web uygulaması geliştirdim (Redux, yeniden kullanılabilir responsive bileşenler, birim testleri). Çocuklar için Unity 2D oyun da geliştirdim.",
    },
    areas: [],
  },
  {
    company: "Datamarket",
    title: { en: "Cloud Engineer Intern", tr: "Bulut Mühendisi Stajyeri" },
    period: "Sep 2020 — Oct 2020",
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: {
      en: "Azure virtual networks and VMs, web app deployment and CI/CD pipelines in Azure DevOps.",
      tr: "Azure sanal ağları ve sanal makineleri, web uygulaması dağıtımı ve Azure DevOps'ta CI/CD pipeline'ları.",
    },
    areas: [],
  },
  {
    company: "Arçelik",
    title: { en: "Digital Marketing Intern", tr: "Dijital Pazarlama Stajyeri" },
    period: "Aug 2019 — Sep 2019",
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: {
      en: "Digital strategy and marketing department; identified website UX/UI issues and proposed solutions.",
      tr: "Dijital strateji ve pazarlama departmanı; web sitesindeki UX/UI sorunlarını tespit edip çözüm önerileri geliştirdim.",
    },
    areas: [],
  },
];
