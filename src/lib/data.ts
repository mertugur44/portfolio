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
  secondaryLine?: string;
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
  /** GitHub'daki depo adı; canlı yıldız bilgisi bununla eşleştirilir. */
  repoName?: string;
  githubUrl?: string;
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
  linkedinProfileUrl: "https://linkedin.com/in/mertugur4416",
  email: "ugurmert323@gmail.com",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "Projeler", href: "#projeler" },
  { label: "Yetenekler", href: "#yetenekler" },
  { label: "İletişim", href: "#iletisim" },
];

export const HERO_CONTENT: HeroContent = {
  title: "Merhaba, ben Mert.",
  subtitle: "Yazılım mühendisiyim. Web uygulamaları ve yapay zekâ destekli ürünler geliştiriyorum.",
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
    "Yeni mezun bir yazılım mühendisiyim. Backend, web ve yapay zekâ alanlarında projeler geliştiriyorum, ikisi şu an canlıda.",
  facts: [
    { label: "Konum", value: "İstanbul" },
    {
      label: "Eğitim",
      value: "İstanbul Beykent Üniversitesi",
      secondaryLine: "Yazılım Mühendisliği, 3.61 / 4.00",
    },
  ],
};

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "staj-1",
    index: "01",
    label: "1. Staj",
    title: "HAWK, Yazılım Departmanı Stajyeri",
    period: "Ağustos – Eylül 2025",
    organization: "HAWK",
    description:
      "PHP, JavaScript ve MySQL ile ürün, stok ve sipariş yönetimini kapsayan bir e-ticaret uygulaması geliştirdim ve test ettim.",
  },
  {
    id: "staj-2",
    index: "02",
    label: "2. Staj",
    title: "VAKKO, Dijital Kanallar Stajyeri",
    period: "Temmuz – Ağustos 2026",
    organization: "VAKKO",
    description:
      "3 markanın web ve mobil kanallarında 50+ test uyguladım. Sipariş, ürün ve ödeme kayıtlarını SAP Commerce Backoffice'te doğruladım.",
  },
  {
    id: "mezuniyet",
    index: "03",
    label: "Mezuniyet",
    title: "İstanbul Beykent Üniversitesi, Yazılım Mühendisliği",
    period: "Eylül 2022 – Eylül 2026",
    organization: "İstanbul Beykent Üniversitesi",
    description:
      "3.61 ortalamayla mezun oldum. FinTech ve yapay zekâ üzerine yazdığım makale Çağrı Temel Özel Ödülü'nü aldı.",
  },
  {
    id: "siradaki-durak",
    index: "04",
    label: "Sıradaki Durak",
    title: "Burası şimdilik boş.",
    period: "",
    organization: "",
    description:
      "İyi bir ekip ve çözülecek güzel problemler arıyorum.",
    badge: "Open to Work",
    isOpenSlot: true,
  },
];

export const PROJECTS_HEADER: ProjectsIntroContent = {
  heading: "Fikir düştü, üretim başladı.",
  description: "Canlıdaki ürünlerim, bitirme projem ve kişisel çalışmalarım.",
};

/**
 * Projeler bölümünde gösterilen seçili projeler. GitHub API erişilemediğinde
 * `/api/projects` için yedek liste olarak da kullanılır.
 */
export const PROJECTS: Project[] = [
  {
    id: "tadimetre",
    title: "Tadimetre",
    year: "2026",
    summary:
      "Yorumlardan mekân öneren, yapay zekâ asistanlı canlı platform.",
    repoName: "venue-review-platform",
    githubUrl:
      "https://github.com/mertugur44/venue-review-platform",
    liveUrl: "https://tadimetre.com",
    technologies: ["Python/FastAPI", "React", "PostgreSQL"],
  },
  {
    id: "finans-platformu",
    title: "Finansal Analiz & AI Platformu",
    year: "2026",
    summary:
      "Piyasa takibi ve yapay zekâ asistanı. Ekip lideri olduğum bitirme projesi.",
    liveUrl: "https://kriptotufan.com",
    technologies: ["Java/Spring Boot", "React", "SQL Server"],
  },
  {
    id: "mu-sigorta",
    title: "MU Sigorta",
    year: "2026",
    summary:
      "Poliçe, ödeme ve hasarı tek yerden yöneten sigorta sistemi.",
    repoName: "insurance-operations-reporting-system",
    githubUrl:
      "https://github.com/mertugur44/insurance-operations-reporting-system",
    technologies: ["Java/Spring Boot", "Oracle", "Spring AI"],
  },
  {
    id: "finansal-haber",
    title: "Finansal Haber Sınıflandırma",
    year: "2025",
    summary:
      "4.845 haberi sınıflandıran, makaleye dönüşen NLP projesi.",
    repoName: "financial-news-nlp-classification",
    githubUrl:
      "https://github.com/mertugur44/financial-news-nlp-classification",
    technologies: ["Python", "TensorFlow", "Scikit-learn"],
  },
  {
    id: "dietcok",
    title: "DietCok",
    year: "2025",
    summary:
      "Kalori takip uygulaması. Sorgu süresini 10,6 ms'den 0,1 ms'ye indirdim.",
    repoName: "dietcok-aspnet-core-calorie-tracker",
    githubUrl:
      "https://github.com/mertugur44/dietcok-aspnet-core-calorie-tracker",
    technologies: ["C#", "ASP.NET Core", "SQL Server"],
  },
];

export const SKILLS_HEADER = {
  heading: "Yetenekler",
  description:
    "Projelerimde ve stajlarımda kullandığım teknolojiler, nerede kullandığımla birlikte.",
} as const;

export const SKILL_MAPPINGS: SkillMapping[] = [
  {
    id: "python",
    category: "Dil",
    technology: "Python",
    role: "Backend ve yapay zekâ",
    usage:
      "Tadimetre'nin API'sini FastAPI ile yazdım. Finansal haber projesinde verileri işleyip modelleri eğittim.",
    focusAreas: ["FastAPI", "Pandas", "Pytest"],
  },
  {
    id: "java",
    category: "Dil",
    technology: "Java",
    role: "Kurumsal backend",
    usage:
      "MU Sigorta'yı ve finans platformunu Java ile geliştirdim.",
    focusAreas: ["JUnit", "Maven", "OOP"],
  },
  {
    id: "spring",
    category: "Çatı",
    technology: "Spring Boot",
    role: "REST ve SOAP servisleri",
    usage:
      "MU Sigorta'da SOAP entegrasyonu kurdum, poliçe ve ödeme süreçlerini Spring Batch ile otomatikleştirdim.",
    focusAreas: ["Spring Security", "Spring Batch", "SOAP"],
  },
  {
    id: "csharp",
    category: "Dil",
    technology: "C#",
    role: "ASP.NET Core ile web geliştirme",
    usage:
      "DietCok'u ASP.NET Core MVC ve Entity Framework Core ile geliştirdim.",
    focusAreas: ["ASP.NET Core", "EF Core", "LINQ"],
  },
  {
    id: "ai",
    category: "Yapay Zekâ",
    technology: "LLM, RAG ve AI Agents",
    role: "Yapay zekâyı ürüne eklemek",
    usage:
      "Tadimetre'de yorumlardan öneri üreten bir RAG asistanı, MU Sigorta'da veriyi analiz edip raporlayan iki ajan tasarladım.",
    focusAreas: ["RAG", "LLM Fine-Tuning", "Tool Calling"],
  },
  {
    id: "sql",
    category: "Veri",
    technology: "SQL",
    role: "Veri modelleme ve sorgu optimizasyonu",
    usage:
      "SQL Server, PostgreSQL ve MySQL kullandım. DietCok'ta yavaş sorguları inceleyip indeksle hızlandırdım.",
    focusAreas: ["SQL Server", "PostgreSQL", "İndeksleme"],
  },
  {
    id: "plsql",
    category: "Veri",
    technology: "PL/SQL",
    role: "Oracle Database",
    usage:
      "MU Sigorta'nın veritabanı tarafında Oracle ve PL/SQL kullandım.",
    focusAreas: ["Oracle", "Package", "Raporlama"],
  },
  {
    id: "react",
    category: "Çatı",
    technology: "React",
    role: "Web arayüzleri",
    usage:
      "Tadimetre, finans platformu ve bu sitenin arayüzünü React ile geliştirdim.",
    focusAreas: ["Component yapısı", "Responsive tasarım"],
  },
  {
    id: "typescript",
    category: "Dil",
    technology: "TypeScript",
    role: "Tip güvenli arayüz",
    usage:
      "Tadimetre'nin arayüzünde ve bu sitede kullandım.",
    focusAreas: ["React", "Next.js"],
  },
  {
    id: "javascript",
    category: "Dil",
    technology: "JavaScript",
    role: "Web geliştirme",
    usage:
      "HAWK stajımda e-ticaret uygulamasında ve finans platformunun arayüzünde kullandım.",
    focusAreas: ["Fetch", "Axios"],
  },
  {
    id: "nextjs",
    category: "Çatı",
    technology: "Next.js",
    role: "Bu sitenin temeli",
    usage:
      "Sayfaları ve GitHub'dan proje verisini çeken küçük API'yi Next.js ile kurdum.",
    focusAreas: ["App Router", "Route Handler"],
  },
  {
    id: "tailwind",
    category: "Stil",
    technology: "Tailwind CSS",
    role: "Tasarım ve düzen",
    usage:
      "Bu sitenin renklerini, tipografisini ve mobil düzenini kurdum.",
    focusAreas: ["Responsive tasarım"],
  },
  {
    id: "motion",
    category: "Hareket",
    technology: "Motion",
    role: "Animasyon",
    usage:
      "Bu sitedeki kaydırmaya bağlı sahne geçişlerinde kullandım.",
    focusAreas: ["Scroll animasyonu", "Reduced motion"],
  },
  {
    id: "php",
    category: "Dil",
    technology: "PHP",
    role: "Sunucu tarafı web geliştirme",
    usage:
      "HAWK stajımda ürün, stok ve sipariş yönetimi yapan e-ticaret uygulamasını PHP ve MySQL ile geliştirdim.",
    focusAreas: ["MySQL", "E-ticaret"],
  },
  {
    id: "cpp",
    category: "Dil",
    technology: "C++",
    role: "Programlama temelleri",
    usage:
      "Üniversitede öğrendiğim ilk dil. Veri yapıları ve algoritmaları onunla öğrendim.",
    focusAreas: ["Veri yapıları", "Algoritmalar"],
  },
  {
    id: "docker",
    category: "Araç",
    technology: "Docker",
    role: "Geliştirme ortamı",
    usage:
      "Tadimetre ve MU Sigorta'da uygulama ve veritabanı ortamlarını Docker ile kurdum.",
    focusAreas: ["Docker Compose"],
  },
  {
    id: "playwright",
    category: "Test",
    technology: "Playwright",
    role: "Uçtan uca test",
    usage:
      "Bu sitede sayfa, menü, API ve mobil görünüm kontrolleri için kullandım.",
    focusAreas: ["E2E", "Mobil görünüm"],
  },
  {
    id: "cicd",
    category: "Yayın",
    technology: "GitHub Actions",
    role: "Otomatik test ve build",
    usage:
      "Tadimetre'de 500+ backend testini her değişiklikte otomatik çalıştırıyorum.",
    focusAreas: ["CI", "Otomatik test"],
  },
];

export const CONTACT_CONTENT: ContactContent = {
  heading: "İletişim",
  description:
    "İş fırsatları, projeler veya teknik bir sohbet için bana yazabilirsin.",
  email: SITE_INFO.email,
  availability: "E-postalara genellikle 24 saat içinde dönüş yapıyorum.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@mertugur44",
    href: SITE_INFO.githubProfileUrl,
    description: "Projelerimin kodları ve güncel çalışmalarım.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/mertugur4416",
    href: SITE_INFO.linkedinProfileUrl,
    description: "Deneyimlerim, sertifikalarım ve iletişim.",
  },
  {
    id: "email",
    label: "E-posta",
    handle: SITE_INFO.email,
    href: `mailto:${SITE_INFO.email}`,
    description: "İş görüşmeleri ve doğrudan iletişim için.",
  },
];
