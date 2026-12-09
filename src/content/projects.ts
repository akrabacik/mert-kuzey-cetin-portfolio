import type { Project, ProjectStatus, L } from "@/lib/types";

/**
 * Featured projects + case studies.
 * NOTE: role / process / problem copy is a DRAFT written from the project briefs — review and edit it.
 * - `status` must reflect reality. Concepts stay "concept" until built.
 * - `results` is intentionally empty: add only verified outcomes.
 * - `screenshots`: drop images in /public/images/projects/<slug>/ and list them here.
 *   Never include confidential company data, employee data or internal documents.
 */

export const statusLabel: Record<ProjectStatus, L> = {
  concept: { en: "Concept", tr: "Konsept" },
  prototype: { en: "Prototype", tr: "Prototip" },
  "in-development": { en: "In development", tr: "Geliştiriliyor" },
  internal: { en: "Internal tool", tr: "Kurum içi araç" },
  live: { en: "Live", tr: "Yayında" },
};

export const projects: Project[] = [
  {
    slug: "reward-catalog-platform",
    index: "01",
    name: "Reward Catalog Platform",
    category: { en: "Digital Product Development", tr: "Dijital Ürün Geliştirme" },
    summary: {
      en: "An internal digital catalog platform designed to centralize reward information, locations, pricing and administrative management.",
      tr: "Ödül bilgilerini, lokasyonları, fiyatlandırmayı ve yönetimsel işlemleri tek bir yerde toplamak için tasarlanmış kurum içi dijital katalog platformu.",
    },
    status: "internal",
    tech: ["React", "Supabase", "GitHub"],
    cover: "catalog",
    caseStudy: {
      overview: {
        en: "A single, searchable catalog for reward items — what they are, where they are, what they cost — with an admin layer to keep it current.",
        tr: "Ödül öğeleri için tek ve aranabilir bir katalog — ne oldukları, nerede oldukları, maliyetleri — ve güncel tutmak için bir yönetim katmanı.",
      },
      problem: {
        en: "Reward information lived across scattered files and messages, which made it slow to answer simple questions and easy for details to drift out of date.",
        tr: "Ödül bilgileri dağınık dosya ve mesajlarda duruyordu; bu da basit soruları yanıtlamayı yavaşlatıyor ve detayların güncelliğini yitirmesine yol açıyordu.",
      },
      solution: {
        en: "A React front end on Supabase that structures every item with its location and pricing, plus an administration view for adding and updating entries.",
        tr: "Her öğeyi lokasyon ve fiyat bilgisiyle yapılandıran, Supabase üzerinde çalışan bir React arayüzü ve kayıt ekleyip güncellemek için bir yönetim ekranı.",
      },
      role: {
        en: "Product concept, data structure, interface design and development.",
        tr: "Ürün konsepti, veri yapısı, arayüz tasarımı ve geliştirme.",
      },
      process: [
        { en: "Mapped the information people actually needed to look up.", tr: "Kullanıcıların gerçekte aradığı bilgileri haritalandırdım." },
        { en: "Designed a relational data model for items, locations and pricing.", tr: "Öğeler, lokasyonlar ve fiyatlar için ilişkisel bir veri modeli tasarladım." },
        { en: "Built the catalog and admin interfaces in React with Supabase.", tr: "Katalog ve yönetim arayüzlerini React ve Supabase ile geliştirdim." },
        { en: "Versioned the codebase on GitHub for iterative releases.", tr: "Kod tabanını aşamalı sürümler için GitHub üzerinde yönettim." },
      ],
      screenshots: [],
      results: [],
      future: [
        { en: "Role-based access for different teams.", tr: "Farklı ekipler için rol tabanlı erişim." },
        { en: "Usage analytics to see which items matter most.", tr: "En çok ilgi gören öğeleri görmek için kullanım analitiği." },
        { en: "Bulk import and export for faster updates.", tr: "Daha hızlı güncelleme için toplu içe/dışa aktarma." },
      ],
    },
  },
  {
    slug: "field-production-app",
    index: "02",
    name: "Field Production App",
    category: { en: "Production Technology", tr: "Prodüksiyon Teknolojisi" },
    summary: {
      en: "A digital platform concept focused on production planning, field operations, crew coordination and workflow centralization.",
      tr: "Prodüksiyon planlaması, saha operasyonları, ekip koordinasyonu ve iş akışlarının merkezileştirilmesine odaklanan dijital platform konsepti.",
    },
    status: "concept",
    tech: [],
    cover: "field",
    caseStudy: {
      overview: {
        en: "A concept for one operational hub that a field production team could plan, coordinate and communicate from.",
        tr: "Bir saha prodüksiyon ekibinin planlama, koordinasyon ve iletişimini tek bir yerden yürütebileceği operasyon merkezi konsepti.",
      },
      problem: {
        en: "Field productions involve many moving parts — crews, locations, schedules and last-minute changes — typically spread across separate tools and channels.",
        tr: "Saha prodüksiyonları ekipler, lokasyonlar, programlar ve son dakika değişiklikleri gibi pek çok parçadan oluşur ve bunlar genellikle ayrı araç ve kanallara dağılmıştır.",
      },
      solution: {
        en: "A mobile-first platform concept that brings plans, crew assignments and daily workflows into a single shared view.",
        tr: "Planları, ekip görevlendirmelerini ve günlük iş akışlarını tek bir ortak görünümde toplayan, mobil öncelikli bir platform konsepti.",
      },
      role: { en: "Concept and product design.", tr: "Konsept ve ürün tasarımı." },
      process: [
        { en: "Outlined the core operational flows of a production day.", tr: "Bir prodüksiyon gününün temel operasyonel akışlarını çıkardım." },
        { en: "Defined modules for planning, crew and field operations.", tr: "Planlama, ekip ve saha operasyonları için modüller tanımladım." },
        { en: "Sketched the information architecture and key screens.", tr: "Bilgi mimarisini ve ana ekranları taslak olarak hazırladım." },
      ],
      screenshots: [],
      results: [],
      future: [
        { en: "Clickable prototype for user testing.", tr: "Kullanıcı testleri için tıklanabilir prototip." },
        { en: "Offline support for remote locations.", tr: "Uzak lokasyonlar için çevrimdışı destek." },
      ],
    },
  },
  {
    slug: "ai-automation-systems",
    index: "03",
    name: "AI Automation Systems",
    category: { en: "Business Automation", tr: "İş Otomasyonu" },
    summary: {
      en: "Business workflow automations designed to reduce repetitive manual tasks, improve internal communication and increase operational efficiency.",
      tr: "Tekrarlayan manuel işleri azaltmak, iç iletişimi iyileştirmek ve operasyonel verimliliği artırmak için tasarlanmış iş akışı otomasyonları.",
    },
    status: "internal",
    tech: ["Power Automate", "Microsoft Teams", "SharePoint", "Excel"],
    cover: "automation",
    caseStudy: {
      overview: {
        en: "A set of Microsoft 365 automations connecting the tools teams already use day to day.",
        tr: "Ekiplerin günlük olarak kullandığı araçları birbirine bağlayan Microsoft 365 otomasyonları.",
      },
      problem: {
        en: "Recurring manual steps — copying data, sending updates, chasing approvals — consumed time and introduced inconsistencies.",
        tr: "Veri kopyalama, güncelleme gönderme, onay takibi gibi tekrarlayan manuel adımlar zaman alıyor ve tutarsızlıklara yol açıyordu.",
      },
      solution: {
        en: "Power Automate flows that move data between Excel and SharePoint and deliver the right notifications to Microsoft Teams automatically.",
        tr: "Excel ve SharePoint arasında veri taşıyan ve doğru bildirimleri Microsoft Teams'e otomatik ileten Power Automate akışları.",
      },
      role: { en: "Process analysis, automation design and implementation.", tr: "Süreç analizi, otomasyon tasarımı ve uygulama." },
      process: [
        { en: "Identified repetitive tasks worth automating.", tr: "Otomasyona değer tekrarlayan görevleri belirledim." },
        { en: "Designed triggers, data flows and notification rules.", tr: "Tetikleyicileri, veri akışlarını ve bildirim kurallarını tasarladım." },
        { en: "Built and refined the flows with the teams using them.", tr: "Akışları, onları kullanan ekiplerle birlikte geliştirip iyileştirdim." },
      ],
      screenshots: [],
      results: [],
      future: [
        { en: "AI-assisted summaries inside automated updates.", tr: "Otomatik güncellemelere yapay zekâ destekli özetler." },
        { en: "Central monitoring for all running flows.", tr: "Çalışan tüm akışlar için merkezi izleme." },
      ],
    },
  },
  {
    slug: "production-scheduling-system",
    index: "04",
    name: "Production Scheduling System",
    category: { en: "Operations Management", tr: "Operasyon Yönetimi" },
    summary: {
      en: "A scheduling and resource management concept for coordinating production teams, game areas and operational requirements.",
      tr: "Prodüksiyon ekiplerini, oyun alanlarını ve operasyonel gereksinimleri koordine etmek için bir planlama ve kaynak yönetimi konsepti.",
    },
    status: "concept",
    tech: [],
    cover: "schedule",
    caseStudy: {
      overview: {
        en: "A concept for planning who, where and what across a production — teams, game areas and requirements — on one timeline.",
        tr: "Bir prodüksiyonda kim, nerede ve ne sorularını — ekipler, oyun alanları ve gereksinimler — tek bir zaman çizelgesinde planlamak için bir konsept.",
      },
      problem: {
        en: "Coordinating several teams around shared areas and changing requirements makes conflicts hard to spot early.",
        tr: "Ortak alanlar ve değişen gereksinimler etrafında birden fazla ekibi koordine etmek, çakışmaları erken fark etmeyi zorlaştırır.",
      },
      solution: {
        en: "A resource-aware schedule that shows team and area allocations together and highlights conflicts.",
        tr: "Ekip ve alan tahsislerini birlikte gösteren ve çakışmaları vurgulayan, kaynak farkındalığı olan bir program.",
      },
      role: { en: "Concept and system design.", tr: "Konsept ve sistem tasarımı." },
      process: [
        { en: "Modelled teams, areas and requirements as schedulable resources.", tr: "Ekipleri, alanları ve gereksinimleri planlanabilir kaynaklar olarak modelledim." },
        { en: "Defined conflict rules and views for different roles.", tr: "Farklı roller için çakışma kuralları ve görünümler tanımladım." },
      ],
      screenshots: [],
      results: [],
      future: [
        { en: "Interactive prototype.", tr: "Etkileşimli prototip." },
        { en: "Calendar and Teams integration.", tr: "Takvim ve Teams entegrasyonu." },
      ],
    },
  },
  {
    slug: "ai-pharmacy-assistant",
    index: "05",
    name: "AI Pharmacy Assistant",
    category: { en: "AI Product Development", tr: "Yapay Zekâ Ürün Geliştirme" },
    summary: {
      en: "An AI-powered pharmacy management concept designed to support operational reporting, financial analysis and intelligent business insights.",
      tr: "Operasyonel raporlama, finansal analiz ve akıllı iş içgörülerini desteklemek için tasarlanmış, yapay zekâ destekli eczane yönetimi konsepti.",
    },
    status: "prototype",
    tech: [],
    cover: "pharmacy",
    liveUrl: "https://pharma-ai-eight.vercel.app/dashboard",
    image: "/images/projects/ai-pharmacy-assistant/dashboard.webp",
    caseStudy: {
      overview: {
        en: "A concept for an assistant that helps a pharmacy owner understand operations and finances in plain language.",
        tr: "Bir eczane sahibinin operasyonlarını ve finansını sade bir dille anlamasına yardımcı olan bir asistan konsepti.",
      },
      problem: {
        en: "Small business owners often have the data but not the time to turn it into reports and decisions.",
        tr: "Küçük işletme sahiplerinin çoğu zaman verisi vardır ama bunu rapora ve karara dönüştürecek zamanı yoktur.",
      },
      solution: {
        en: "An AI layer over operational and financial data that produces reports and answers questions conversationally.",
        tr: "Operasyonel ve finansal veriler üzerinde rapor üreten ve soruları sohbet ederek yanıtlayan bir yapay zekâ katmanı.",
      },
      role: { en: "Concept, product design and prototype development.", tr: "Konsept, ürün tasarımı ve prototip geliştirme." },
      process: [
        { en: "Listed the reports and questions an owner needs most.", tr: "Bir işletme sahibinin en çok ihtiyaç duyduğu rapor ve soruları listeledim." },
        { en: "Designed the data inputs and assistant interactions.", tr: "Veri girdilerini ve asistan etkileşimlerini tasarladım." },
        { en: "Built a working dashboard prototype, deployed on Vercel.", tr: "Vercel üzerinde yayında olan çalışan bir dashboard prototipi geliştirdim." },
      ],
      screenshots: [
        {
          src: "/images/projects/ai-pharmacy-assistant/dashboard.webp",
          alt: { en: "PharmaAI main dashboard with revenue cards and quick actions (synthetic demo data)", tr: "Ciro kartları ve hızlı işlemlerle PharmaAI ana paneli (sentetik demo verisi)" },
        },
      ],
      results: [],
      future: [
        { en: "Connect real pharmacy data sources.", tr: "Gerçek eczane veri kaynaklarının bağlanması." },
        { en: "Deeper AI-generated financial insights.", tr: "Yapay zekâ ile daha derin finansal içgörüler." },
      ],
    },
  },
  {
    slug: "aishuman",
    index: "06",
    name: "AIsHuman",
    category: { en: "Conversational AI", tr: "Konuşmaya Dayalı Yapay Zekâ" },
    summary: {
      en: "A conversational AI assistant concept combining voice interaction, business intelligence and personal productivity.",
      tr: "Sesli etkileşim, iş zekâsı ve kişisel verimliliği bir araya getiren konuşmaya dayalı yapay zekâ asistanı konsepti.",
    },
    status: "prototype",
    tech: ["ElevenLabs", "AI APIs"],
    cover: "voice",
    image: "/images/projects/aishuman/dashboard.webp",
    caseStudy: {
      overview: {
        en: "A voice-first assistant concept that you talk to about your work, your data and your day.",
        tr: "İşiniz, verileriniz ve gününüz hakkında konuşabileceğiniz, ses öncelikli bir asistan konsepti.",
      },
      problem: {
        en: "Productivity and business tools are fragmented, and most still expect you to type and click.",
        tr: "Verimlilik ve iş araçları dağınık; çoğu hâlâ yazmanızı ve tıklamanızı bekliyor.",
      },
      solution: {
        en: "Natural voice (ElevenLabs) combined with AI models to answer questions, summarise information and help plan work.",
        tr: "Soruları yanıtlamak, bilgiyi özetlemek ve iş planlamasına yardımcı olmak için doğal ses (ElevenLabs) ile yapay zekâ modellerinin birleşimi.",
      },
      role: { en: "Concept, conversation design and prototyping.", tr: "Konsept, konuşma tasarımı ve prototipleme." },
      process: [
        { en: "Explored voice interaction patterns.", tr: "Sesli etkileşim kalıplarını araştırdım." },
        { en: "Connected voice synthesis with AI APIs.", tr: "Ses sentezini yapay zekâ API'leriyle bağladım." },
      ],
      screenshots: [
        {
          src: "/images/projects/aishuman/dashboard.webp",
          alt: { en: "AIsHuman dashboard — standby state with live transcript, quick commands and connected services", tr: "AIsHuman paneli — bekleme durumu, canlı transkript, hızlı komutlar ve bağlı servisler" },
        },
      ],
      results: [],
      future: [
        { en: "Connectors to calendars and business data.", tr: "Takvim ve iş verilerine bağlantılar." },
        { en: "Personal memory with clear privacy controls.", tr: "Net gizlilik kontrolleriyle kişisel hafıza." },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
