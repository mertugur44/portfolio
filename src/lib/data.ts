export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  description: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutContent {
  heading: string;
  summary: string;
  facts: AboutFact[];
}

export interface CareerMilestone {
  id: string;
  index: string;
  label: string;
  title: string;
  period: string;
  organization: string;
  description: string;
  badge?: string;
  isOpenSlot?: boolean;
}

export interface ProjectsIntroContent {
  heading: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  summary: string;
  githubUrl: string;
  liveUrl?: string;
  technologies: string[];
}

export interface SkillMapping {
  id: string;
  category: string;
  technology: string;
  role: string;
  usage: string;
  focusAreas: string[];
}

export interface ContactContent {
  heading: string;
  description: string;
  email: string;
  availability: string;
}

export const SITE_INFO = {
  brandName: "Mert Uğur",
  copyrightHolder: "Mert Uğur",
  year: "2026",
  githubProfileUrl: "https://github.com/mertugur44",
  linkedinProfileUrl: "https://linkedin.com/in/mertugur",
  email: "merhaba@mertugur.dev",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "Projeler", href: "#projeler" },
  { label: "Yetenekler", href: "#yetenekler" },
  { label: "İletişim", href: "#iletisim" },
];

export const HERO_CONTENT: HeroContent = {
  title: "Merhaba, ben Mert.",
  subtitle: "Sade mimari ve yüksek performansla modern web ürünleri geliştiriyorum.",
  primaryCta: {
    label: "Projeler",
    href: "#projeler",
  },
  secondaryCta: {
    label: "GitHub",
    href: SITE_INFO.githubProfileUrl,
  },
};

export const ABOUT_CONTENT: AboutContent = {
  heading: "Hakkımda",
  summary:
    "Next.js, TypeScript ve Tailwind CSS ile tip güvenli, hızlı ve bakımı kolay arayüzler kuruyorum. Gereksiz bağımlılıklardan uzak durup her teknik kararı somut bir ihtiyaca dayandırıyorum.",
  facts: [
    { label: "Konum", value: "İstanbul, TR" },
    { label: "Odak", value: "Frontend & Full-Stack" },
    { label: "Yaklaşım", value: "Sade, tipli, ölçülebilir" },
  ],
};

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "staj-1",
    index: "01",
    label: "1. Staj",
    title: "[1. Staj Şirket / Rol]",
    period: "1. Durak",
    organization: "",
    description: "",
  },
  {
    id: "mezuniyet",
    index: "02",
    label: "Mezuniyet",
    title: "[Mezuniyet Üniversite / Bölüm]",
    period: "2. Durak",
    organization: "",
    description: "",
  },
  {
    id: "staj-2",
    index: "03",
    label: "2. Staj",
    title: "[2. Staj Şirket / Rol]",
    period: "3. Durak",
    organization: "",
    description: "",
  },
  {
    id: "siradaki-durak",
    index: "04",
    label: "Sıradaki Durak",
    title: "Burası şimdilik boş.",
    period: "4. Durak",
    organization: "",
    description:
      "Yeni bir hikaye, iyi bir ekip ve çözülecek güzel problemler arıyorum.",
    badge: "Open to Work",
    isOpenSlot: true,
  },
];

export const PROJECTS_HEADER: ProjectsIntroContent = {
  heading: "Fikir düştü, üretim başladı.",
  description: "GitHub üzerindeki güncel açık kaynak çalışmalarım.",
};

/**
 * GitHub API erişilemediğinde `/api/projects` için kullanılan kısa yedek liste.
 */
export const PROJECTS: Project[] = [
  {
    id: "portfolio",
    title: "portfolio",
    year: "2026",
    summary:
      "Next.js App Router, TypeScript, Tailwind CSS ve Motion ile geliştirilmiş kişisel portfolyo sitesi.",
    githubUrl: "https://github.com/mertugur44/portfolio",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
  },
  {
    id: "financial-news-nlp-classification",
    title: "financial-news-nlp-classification",
    year: "2025",
    summary:
      "Finansal haber metinlerinin doğal dil işleme yöntemleriyle sınıflandırılması üzerine çalışma.",
    githubUrl: "https://github.com/mertugur44/financial-news-nlp-classification",
    technologies: ["Python", "NLP", "Machine Learning"],
  },
  {
    id: "dietcok-aspnet-core-calorie-tracker",
    title: "dietcok-aspnet-core-calorie-tracker",
    year: "2025",
    summary:
      "ASP.NET Core tabanlı günlük kalori ve beslenme takip web uygulaması.",
    githubUrl: "https://github.com/mertugur44/dietcok-aspnet-core-calorie-tracker",
    technologies: ["C#", "ASP.NET Core", "Web App"],
  },
  {
    id: "insurance-operations-reporting-system",
    title: "insurance-operations-reporting-system",
    year: "2025",
    summary:
      "Sigorta operasyon süreçlerini takip etmeye ve raporlamaya yönelik uygulama.",
    githubUrl:
      "https://github.com/mertugur44/insurance-operations-reporting-system",
    technologies: ["Operations", "Reporting"],
  },
  {
    id: "42-discovery-piscine-python",
    title: "42-discovery-piscine-python",
    year: "2024",
    summary:
      "42 Discovery Piscine kapsamında Python ile geliştirilen temel algoritma ve programlama alıştırmaları.",
    githubUrl: "https://github.com/mertugur44/42-discovery-piscine-python",
    technologies: ["Python", "42 Piscine"],
  },
];

export const SKILLS_HEADER = {
  heading: "Yetenekler",
  description:
    "Günlük geliştirmede tercih ettiğim temel araçlar ve kullanım alanları.",
} as const;

export const SKILL_MAPPINGS: SkillMapping[] = [
  {
    id: "python",
    category: "Dil",
    technology: "Python",
    role: "Veri işleme, NLP ve algoritma geliştirme",
    usage:
      "Doğal dil işleme modelleri, betik otomasyonları ve algoritmik problem çözümleri için.",
    focusAreas: ["NLP", "Veri Analizi", "Algoritmalar"],
  },
  {
    id: "java",
    category: "Dil",
    technology: "Java",
    role: "Nesne yönelimli kurumsal uygulama geliştirme",
    usage:
      "Modüler backend servisleri, katmanlı mimari ve güçlü tip disiplini gerektiren projeler için.",
    focusAreas: ["OOP", "Backend Mimari"],
  },
  {
    id: "sql",
    category: "Veri",
    technology: "SQL",
    role: "İlişkisel veri modelleme ve sorgu optimizasyonu",
    usage:
      "Şema tasarımı, karmaşık raporlama sorguları ve veri bütünlüğü yönetimi için.",
    focusAreas: ["Sorgu Tasarımı", "Raporlama", "İndeksleme"],
  },
  {
    id: "plsql",
    category: "Veri",
    technology: "PL/SQL",
    role: "Veritabanı içi prosedürel mantık ve raporlama",
    usage:
      "Saklı yordamlar, tetikleyiciler ve operasyonel veri akışlarını veritabanı katmanında yönetmek için.",
    focusAreas: ["Stored Procedures", "Operasyonel Veri"],
  },
  {
    id: "javascript",
    category: "Dil",
    technology: "JavaScript",
    role: "Etkileşimli web ve istemci/sunucu mantığı",
    usage:
      "Modern tarayıcı API'leri, asenkron veri akışları ve dinamik arayüz davranışları için.",
    focusAreas: ["ESNext", "DOM & Web API"],
  },
  {
    id: "typescript",
    category: "Dil",
    technology: "TypeScript (strict)",
    role: "Tip güvenliği ve veri sözleşmeleri",
    usage:
      "Veri modellerini, bileşen arayüzlerini ve API yanıtlarını `any` kullanmadan doğrulamak için.",
    focusAreas: ["Type Guards", "DTO Tipleri"],
  },
  {
    id: "php",
    category: "Dil",
    technology: "PHP",
    role: "Sunucu taraflı web geliştirme",
    usage:
      "Dinamik web uygulamaları, form/oturum akışları ve veritabanı bağlantılı backend sayfaları için.",
    focusAreas: ["Server-Side Web", "Veri Entegrasyonu"],
  },
  {
    id: "csharp",
    category: "Dil",
    technology: "C#",
    role: "ASP.NET Core ve uygulama geliştirme",
    usage:
      "Web uygulamaları, katmanlı iş mantığı ve tip güvenli .NET backend projeleri için.",
    focusAreas: ["ASP.NET Core", ".NET Ekosistemi"],
  },
  {
    id: "cpp",
    category: "Dil",
    technology: "C++",
    role: "Düşük seviye bellek ve algoritma temelleri",
    usage:
      "Performans odaklı veri yapıları, bellek yönetimi ve sistem seviyesi problem çözümleri için.",
    focusAreas: ["Veri Yapıları", "Bellek Yönetimi"],
  },
  {
    id: "nextjs",
    category: "Çatı",
    technology: "Next.js (App Router)",
    role: "Server Components & Route Handler",
    usage:
      "Sunucu öncelikli sayfa mimarisi, görsel/font optimizasyonu ve tekil API katmanı için.",
    focusAreas: ["SSR & PPR", "BFF API", "Performans"],
  },
  {
    id: "tailwind",
    category: "Stil",
    technology: "Tailwind CSS",
    role: "Tasarım tokenları & duyarlı düzen",
    usage:
      "Renk paletini, tipografi ölçeğini ve temiz duyarlı grid sistemlerini kurmak için.",
    focusAreas: ["Design Tokens", "Responsive UI"],
  },
  {
    id: "motion",
    category: "Hareket",
    technology: "Motion",
    role: "Scroll bağlantılı anlatı geçişleri",
    usage:
      "Maske geçişleri, erişilebilir (`reduced-motion`) mikro-etkileşimler ve akıcı sahne akışları için.",
    focusAreas: ["useScroll", "clip-path"],
  },
  {
    id: "playwright",
    category: "Test",
    technology: "Playwright",
    role: "Uçtan uca (E2E) doğrulama",
    usage:
      "Masaüstü ve mobil ekranlarda navigasyon, API ve taşma kontrollerini otomatikleştirmek için.",
    focusAreas: ["Desktop & Mobile", "CI Doğrulama"],
  },
  {
    id: "cicd",
    category: "Yayın",
    technology: "GitHub Actions & AWS Amplify",
    role: "Otomatik kontrol ve dağıtım",
    usage:
      "Lint, build ve E2E testlerini her push'ta doğrulayıp SSR uygulamayı yayına almak için.",
    focusAreas: ["CI Pipeline", "SSR Hosting"],
  },
];

export const CONTACT_CONTENT: ContactContent = {
  heading: "İletişim",
  description:
    "Yeni bir proje, iş birliği ya da teknik bir sohbet için doğrudan ulaşabilirsin.",
  email: SITE_INFO.email,
  availability: "E-postalara genellikle 24 saat içinde dönüş yapıyorum.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@mertugur44",
    href: SITE_INFO.githubProfileUrl,
    description: "Açık kaynak depolar, denemeler ve aktif çalışmalar.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/mertugur",
    href: SITE_INFO.linkedinProfileUrl,
    description: "Deneyim geçmişi ve profesyonel bağlantılar.",
  },
  {
    id: "email",
    label: "E-posta",
    handle: SITE_INFO.email,
    href: `mailto:${SITE_INFO.email}`,
    description: "Proje görüşmeleri ve doğrudan iletişim için.",
  },
];
