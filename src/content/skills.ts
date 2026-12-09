/**
 * Skills are listed without proficiency levels by design.
 * `icon` maps to a lucide-react icon name used in components/sections/Skills.tsx.
 */
export type SkillGroup = {
  id: string;
  title: { en: string; tr: string };
  blurb: { en: string; tr: string };
  items: { name: string; tr?: string; icon: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ops",
    title: { en: "Operations", tr: "Operasyon" },
    blurb: { en: "Running complex, multi-team productions.", tr: "Çok ekipli, karmaşık prodüksiyonları yönetmek." },
    items: [
      { name: "Production Operations", tr: "Prodüksiyon Operasyonları", icon: "Clapperboard" },
      { name: "Project Management", tr: "Proje Yönetimi", icon: "KanbanSquare" },
      { name: "Team Coordination", tr: "Ekip Koordinasyonu", icon: "Users" },
      { name: "Resource Planning", tr: "Kaynak Planlama", icon: "CalendarRange" },
      { name: "Process Improvement", tr: "Süreç İyileştirme", icon: "RefreshCcw" },
      { name: "Operational Reporting", tr: "Operasyonel Raporlama", icon: "FileBarChart" },
    ],
  },
  {
    id: "ai",
    title: { en: "AI & Automation", tr: "Yapay Zekâ & Otomasyon" },
    blurb: { en: "Using AI to remove repetitive work.", tr: "Tekrarlayan işi yapay zekâ ile ortadan kaldırmak." },
    items: [
      { name: "Claude", icon: "Sparkles" },
      { name: "ChatGPT", icon: "MessageSquare" },
      { name: "AI Agents", tr: "Yapay Zekâ Ajanları", icon: "Bot" },
      { name: "Prompt Engineering", icon: "TextCursorInput" },
      { name: "Workflow Automation", tr: "İş Akışı Otomasyonu", icon: "Workflow" },
      { name: "ElevenLabs", icon: "AudioLines" },
    ],
  },
  {
    id: "tech",
    title: { en: "Technology", tr: "Teknoloji" },
    blurb: { en: "Shipping web apps and internal tools.", tr: "Web uygulamaları ve iç araçlar geliştirmek." },
    items: [
      { name: "React", icon: "Atom" },
      { name: "Supabase", icon: "Database" },
      { name: "GitHub", icon: "GitBranch" },
      { name: "Vercel", icon: "Triangle" },
      { name: "Power Apps", icon: "AppWindow" },
      { name: "Power Automate", icon: "Zap" },
    ],
  },
  {
    id: "data",
    title: { en: "Data & Business", tr: "Veri & İş" },
    blurb: { en: "Turning operational data into decisions.", tr: "Operasyonel veriyi karara dönüştürmek." },
    items: [
      { name: "Microsoft Excel", icon: "Sheet" },
      { name: "Power Query", icon: "Filter" },
      { name: "SharePoint", icon: "FolderTree" },
      { name: "Oracle ERP", icon: "Building2" },
      { name: "Dashboard Development", tr: "Dashboard Geliştirme", icon: "LayoutDashboard" },
      { name: "Business Process Analysis", tr: "İş Süreci Analizi", icon: "ScanSearch" },
    ],
  },
];
