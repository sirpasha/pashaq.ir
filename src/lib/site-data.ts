export const site = {
  name: "پاشا قمی",
  latin: "Pasha Ghomi",
  role: "مهندس نرم‌افزار و پژوهشگر هوش مصنوعی",
  email: "hello@pashaq.ir",
  url: "https://pashaq.ir",
} as const;

export const navLinks = [
  { href: "#projects", label: "کارها" },
  { href: "#about", label: "درباره" },
  { href: "#contact", label: "تماس" },
] as const;

export const roles = [
  "سیستم‌های هوش مصنوعی می‌سازم",
  "ایجنت‌های خودمختار طراحی می‌کنم",
  "زیرساخت مقیاس‌پذیر می‌چینم",
  "محصول را از صفر به تولید می‌برم",
] as const;

export const stats = [
  { value: "۱۰+", label: "سال تجربه" },
  { value: "۴۰+", label: "پروژهٔ تحویل‌شده" },
  { value: "۱۲", label: "نوشته و مقاله" },
  { value: "۳", label: "محصول فعال" },
] as const;

export const stack = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Supabase",
  "Cloudflare Workers",
  "LLM Orchestration",
  "RAG",
  "Vector DB",
  "Docker",
  "Redis",
  "Tailwind CSS",
] as const;

export type Project = {
  title: string;
  tag: string;
  description: string;
  href: string;
  meta: string;
};

export const projects: Project[] = [
  {
    title: "منیجنت",
    tag: "پلتفرم ایجنت",
    description:
      "زیرساختی برای ساخت، اتصال و مدیریت ایجنت‌های هوش مصنوعی؛ از ابزارهای MCP تا حافظهٔ پایدار و زمان‌بندی اجرا.",
    href: "#contact",
    meta: "در حال توسعه",
  },
  {
    title: "لایهٔ مدل",
    tag: "درگاه یکپارچه",
    description:
      "یک واسط برای مدل‌های تصویری و ویدیویی چندپرووایدری؛ نرمال‌سازی خروجی، مدیریت هزینه و صف پردازش ناهمگام.",
    href: "#contact",
    meta: "تولید",
  },
  {
    title: "پاشاق",
    tag: "زیرساخت شبکه",
    description:
      "پنل نمایندگی و مدیریت کاربران روی مرزبان؛ قیمت‌گذاری زنده، تمدید خودکار و گزارش‌های مصرف.",
    href: "#contact",
    meta: "تولید",
  },
  {
    title: "خط لولهٔ ارزیابی",
    tag: "ابزار داخلی",
    description:
      "مجموعه‌ای برای سنجش کیفیت پاسخ مدل‌ها، رگرسیون‌گیری روی پرامپت‌ها و پایش رفتار ایجنت در تولید.",
    href: "#contact",
    meta: "داخلی",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/sirpasha" },
  { label: "X", href: "https://x.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
] as const;
