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
  sceneLabel: string;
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
  scrollHint: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutContent {
  sceneLabel: string;
  dropLabel: string;
  heading: string;
  lead: string;
  paragraphs: string[];
  portraitCaption: string;
  portraitSubcaption: string;
  portraitPathHint: string;
  facts: AboutFact[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  githubUrl: string;
  liveUrl?: string;
  problem: string;
  highlights: string[];
  metrics: ProjectMetric[];
  technologies: string[];
}

export interface SkillProjectRef {
  projectId: string;
  projectTitle: string;
}

export interface SkillMapping {
  id: string;
  category: string;
  technology: string;
  role: string;
  usage: string;
  projects: SkillProjectRef[];
}

export interface ContactContent {
  sceneLabel: string;
  heading: string;
  description: string;
  email: string;
  availability: string;
}

export const SITE_INFO = {
  brandName: "Mert Uğur",
  copyrightHolder: "Mert Uğur",
  year: "2026",
  githubProfileUrl: "https://github.com/mertugur",
  linkedinProfileUrl: "https://linkedin.com/in/mertugur",
  email: "merhaba@mertugur.dev",
  footerNote: "1666 → Bugün · Meraktan mimariye.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "Projeler", href: "#projeler" },
  { label: "Yetenekler", href: "#yetenekler" },
  { label: "İletişim", href: "#iletisim" },
];

export const HERO_CONTENT: HeroContent = {
  sceneLabel: "Sahne I · Ağacın Gölgesi",
  title: "Merhaba, ben Mert.",
  subtitle:
    "Fikirlerin sade bir sorudan doğup çalışan, hızlı ve uzun ömürlü yazılım sistemlerine dönüştüğü yerde üretiyorum.",
  primaryCta: {
    label: "Projeleri Gör",
    href: "#projeler",
  },
  secondaryCta: {
    label: "GitHub",
    href: SITE_INFO.githubProfileUrl,
  },
  scrollHint: "Aşağı kaydır — hikaye başlıyor",
};

export const ABOUT_CONTENT: AboutContent = {
  sceneLabel: "Sahne II · Elmanın Düşüşü",
  dropLabel: "Fikir düştü",
  heading: "Doğru soruyu sormak, çözümün yarısıdır.",
  lead:
    "Tıpkı bir elmanın yere düşmesinin yeni bir düşünce biçimini tetiklemesi gibi, karmaşık yazılım problemleri de çoğu zaman basit bir gözlemle çözülür.",
  paragraphs: [
    "Modern web uygulamaları geliştirirken odağım yalnızca arayüzün iyi görünmesi değil; tip güvenliği, okunabilir mimari ve gerçek kullanıcı hızıdır.",
    "Next.js (App Router), TypeScript ve Tailwind CSS üçlüsüyle hem ürün hissiyatı güçlü hem de bakımı kolay kod tabanları kurmaya çalışıyorum. Gereksiz bağımlılıklardan kaçınır, her teknik kararı somut bir ihtiyaca dayandırırım.",
    "Şu anda uçtan uca test kültürü, temiz API sınırları ve performans odaklı arayüz mühendisliği üzerine çalışıyorum.",
  ],
  portraitCaption: "Levha I · Isaac Newton",
  portraitSubcaption: "Woolsthorpe Bahçesi, 1666",
  portraitPathHint: "public/images/newton.png",
  facts: [
    { label: "Konum", value: "İstanbul, TR" },
    { label: "Odak", value: "Frontend & Full-Stack Web" },
    { label: "Yaklaşım", value: "Sade, tipli, ölçülebilir" },
    { label: "Durum", value: "Yeni projelere açık" },
  ],
};

export const PROJECTS_HEADER = {
  sceneLabel: "Sahne III · Aydınlanma ve Üretim",
  heading: "Fikir düştü, işler başladı.",
  description:
    "Işığın prizmadan geçip tayflarına ayrılması gibi; soyut fikirleri ölçülebilir, modüler ve üretime hazır yazılımlara ayırıyorum.",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "yorunge-notlar",
    index: "01",
    title: "Yörünge Notlar",
    year: "2026",
    category: "Web Uygulaması · Bilgi Yönetimi",
    summary:
      "Markdown tabanlı notları birbirine bağlayan, klavye öncelikli ve hızlı çalışan kişisel bilgi çalışma alanı.",
    githubUrl: "https://github.com/mertugur/yorunge-notlar",
    liveUrl: "https://yorunge-notlar.example.com",
    problem:
      "Dağınık belgeler arasında bağlam kaybetmeden arama yapabilmek ve ağ yapısındaki fikirleri sade bir arayüzde takip etmek.",
    highlights: [
      "App Router ve sunucu bileşenleriyle ilk yükleme süresini düşük tutan modüler sayfa mimarisi.",
      "Strict TypeScript şemalarıyla not etiketleme, geri bağlantılar ve filtreleme akışlarının uçtan uca tip güvenliği.",
      "Tailwind CSS ile düşük göz yorgunluğuna sahip koyu tema tasarım tokenları ve klavye odak yönetimi.",
    ],
    metrics: [
      { label: "Mimari", value: "Modüler" },
      { label: "Tip Kapsamı", value: "%100" },
      { label: "Test Hedefi", value: "Playwright" },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "prizma-takip",
    index: "02",
    title: "Prizma GitHub İzleyici",
    year: "2026",
    category: "BFF & Veri Görselleştirme",
    summary:
      "GitHub depolarının dil dağılımını, son commit hareketlerini ve katkı özetlerini tek bir arayüzde sadeleştiren panel.",
    githubUrl: "https://github.com/mertugur/prizma-github",
    liveUrl: "https://prizma-github.example.com",
    problem:
      "İstemci tarafında hız limitine takılmadan ve API anahtarlarını dışarı sızdırmadan güncel GitHub verilerini düzenli şekilde göstermek.",
    highlights: [
      "Tek bir `src/app/api/` Route Handler katmanı üzerinden önbellekli ve şema doğrulamalı veri çekme deseni.",
      "API yanıtları için `any` içermeyen kesin DTO arayüzleri ve hata durumlarına dayanıklı UI iskeleti.",
      "Ek grafik kütüphanesi eklemeden hafif SVG ve CSS ile oluşturulan dil dağılım çubukları.",
    ],
    metrics: [
      { label: "Backend", value: "Tek Route Handler" },
      { label: "Bağımlılık", value: "Minimal" },
      { label: "Yayın", value: "AWS Amplify" },
    ],
    technologies: ["Next.js", "TypeScript", "GitHub API", "Tailwind CSS"],
  },
  {
    id: "sarkac-lab",
    index: "03",
    title: "Sarkaç Etkileşim Laboratuvarı",
    year: "2025",
    category: "Arayüz & Hareket Denemeleri",
    summary:
      "Fizik tabanlı geçişleri, scroll bağlantılı anlatıları ve erişilebilir hareket tercihlerini test eden küçük bileşen arşivi.",
    githubUrl: "https://github.com/mertugur/sarkac-lab",
    problem:
      "Animasyonları yalnızca dekorasyon olarak değil, hikaye anlatımını ve kullanıcı yönlendirmesini güçlendiren performanslı araçlar haline getirmek.",
    highlights: [
      "Motion (Framer Motion) için `prefers-reduced-motion` uyumlu yay ve sönümleme ön ayarları.",
      "Playwright ile farklı ekran boyutlarında görsel regresyon ve kaydırma akışı kontrolleri.",
      "GitHub Actions üzerinden her push sonrasında otomatik derleme ve kalite kontrol hattı.",
    ],
    metrics: [
      { label: "Erişilebilirlik", value: "Reduced Motion" },
      { label: "CI/CD", value: "GitHub Actions" },
      { label: "E2E", value: "Playwright" },
    ],
    technologies: ["React", "TypeScript", "Motion", "Playwright", "GitHub Actions"],
  },
];

export const SKILLS_HEADER = {
  sceneLabel: "Yetenekler · Uygulama Haritası",
  heading: "Ne kullanıyorum, nerede kullandım?",
  description:
    "Soyut yıldız puanları yerine her teknolojiyi gerçekten kullandığım projelerle ve çözdüğü problemle eşleştiriyorum.",
} as const;

export const SKILL_MAPPINGS: SkillMapping[] = [
  {
    id: "nextjs",
    category: "Çatı",
    technology: "Next.js (App Router)",
    role: "Sayfa mimarisi, font optimizasyonu & Route Handler",
    usage:
      "Sunucu öncelikli bileşen ayrımı, statik içerik optimizasyonu ve ileride eklenecek tekil BFF katmanı için kullanıyorum.",
    projects: [
      { projectId: "yorunge-notlar", projectTitle: "Yörünge Notlar" },
      { projectId: "prizma-takip", projectTitle: "Prizma GitHub İzleyici" },
    ],
  },
  {
    id: "typescript",
    category: "Dil",
    technology: "TypeScript (strict)",
    role: "Tip güvenliği ve veri sözleşmeleri",
    usage:
      "Veri modellerini, bileşen arayüzlerini ve API yanıtlarını `any` kullanmadan derleme zamanında güvence altına almak için.",
    projects: [
      { projectId: "yorunge-notlar", projectTitle: "Yörünge Notlar" },
      { projectId: "prizma-takip", projectTitle: "Prizma GitHub İzleyici" },
      { projectId: "sarkac-lab", projectTitle: "Sarkaç Lab" },
    ],
  },
  {
    id: "tailwind",
    category: "Stil",
    technology: "Tailwind CSS",
    role: "Tasarım tokenları & duyarlı yerleşim",
    usage:
      "Renk paletini, tipografi hiyerarşisini ve gereksiz CSS şişkinliği olmadan duyarlı grid sistemlerini kurmak için.",
    projects: [
      { projectId: "yorunge-notlar", projectTitle: "Yörünge Notlar" },
      { projectId: "prizma-takip", projectTitle: "Prizma GitHub İzleyici" },
    ],
  },
  {
    id: "motion",
    category: "Hareket",
    technology: "Motion (Framer Motion)",
    role: "Fizik tabanlı anlatı geçişleri",
    usage:
      "Bir sonraki aşamada elmanın düşüşü, sahne geçişleri ve erişilebilir etkileşim mikro-animasyonları için planlanıyor.",
    projects: [{ projectId: "sarkac-lab", projectTitle: "Sarkaç Lab" }],
  },
  {
    id: "playwright",
    category: "Test",
    technology: "Playwright",
    role: "Uçtan uca (E2E) doğrulama",
    usage:
      "Navigasyon akışlarını, duyarlı görünümü ve temel etkileşimleri gerçek tarayıcıda doğrulamak için.",
    projects: [{ projectId: "sarkac-lab", projectTitle: "Sarkaç Lab" }],
  },
  {
    id: "cicd",
    category: "Yayın",
    technology: "GitHub Actions & AWS Amplify",
    role: "Otomatik kontrol ve dağıtım",
    usage:
      "Lint, build ve test adımlarını otomatikleştirip projeyi kesintisiz şekilde yayına almak için.",
    projects: [
      { projectId: "prizma-takip", projectTitle: "Prizma GitHub İzleyici" },
      { projectId: "sarkac-lab", projectTitle: "Sarkaç Lab" },
    ],
  },
];

export const CONTACT_CONTENT: ContactContent = {
  sceneLabel: "İletişim · Sonraki Fikir",
  heading: "Yeni bir proje veya fikir mi var?",
  description:
    "Yazılım geliştirme, arayüz mimarisi ya da iş birliği fırsatları için bana aşağıdaki kanallardan doğrudan ulaşabilirsin.",
  email: SITE_INFO.email,
  availability: "E-postalara genellikle 24 saat içinde dönüş yapıyorum.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@mertugur",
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
