export const profile = {
  name: "پاشا قمی",
  handle: "pashaq",
  roles: [
    "مهندس هوش مصنوعی",
    "معمار محصول",
    "آدمِ ایجنت‌ها",
    "عاشق DX",
  ],
  bio: "بیشتر وقتم صرف ساختن سیستم‌هایی می‌شود که مدل‌های زبانی را به محصول واقعی وصل می‌کنند؛ از لایهٔ استنتاج و ارکستراسیون ایجنت تا رابط کاربری فارسی و زیرساخت ابری.",
  email: "hi@pashaq.ir",
  location: "تهران، ایران",
};

export const stats = [
  { value: 12, suffix: "+", label: "سال ساخت محصول" },
  { value: 40, suffix: "+", label: "پروژهٔ تحویل‌شده" },
  { value: 9, suffix: "", label: "ایجنت در تولید" },
  { value: 24, suffix: "/۷", label: "در دسترس" },
];

export const projects = [
  {
    title: "منیجنت",
    kicker: "پلتفرم ایجنت",
    description:
      "زیرساخت چندمستأجری برای ساخت، اجرا و زمان‌بندی ایجنت‌ها؛ با پشتیبانی از MCP، منابع داده و کانال‌های پیام‌رسان.",
    tags: ["Next.js", "Supabase", "Workers", "MCP"],
    href: "https://managent.ir",
    featured: true,
  },
  {
    title: "لایهٔ استنتاج",
    kicker: "زیرساخت",
    description:
      "واسط یکپارچه روی چند پرووایدر مدل؛ نرمال‌سازی خروجی، مدیریت هزینه و مسیرهای جایگزین.",
    tags: ["TypeScript", "Edge", "Observability"],
    href: "#",
    featured: false,
  },
  {
    title: "پایپ‌لاین RAG فارسی",
    kicker: "بازیابی",
    description:
      "چانک‌بندی سازگار با فارسی، امبدینگ و بازیابی ترکیبی روی pgvector با ارزیابی خودکار.",
    tags: ["pgvector", "Postgres", "Evals"],
    href: "#",
    featured: false,
  },
  {
    title: "کیت رابط فارسی",
    kicker: "طراحی",
    description:
      "کامپوننت‌های راست‌چین با توکن‌های معنایی، اعداد فارسی و دسترس‌پذیری کامل.",
    tags: ["RTL", "Tailwind", "a11y"],
    href: "#",
    featured: false,
  },
];

export const stack = [
  "TypeScript",
  "Next.js",
  "React 19",
  "Tailwind",
  "Supabase",
  "Postgres",
  "Cloudflare Workers",
  "OpenNext",
  "Python",
  "LangGraph",
  "MCP",
  "RAG",
  "pgvector",
  "Drizzle",
  "Docker",
  "Playwright",
];

export const posts = [
  {
    title: "چرا ایجنت‌ها بدون حافظهٔ پایدار شکست می‌خورند",
    date: "۱۴۰۵/۰۹/۱۲",
    read: "۷ دقیقه",
    href: "#",
  },
  {
    title: "هزینهٔ واقعی توکن: چیزی که در دمو نمی‌بینید",
    date: "۱۴۰۵/۰۸/۲۴",
    read: "۵ دقیقه",
    href: "#",
  },
  {
    title: "فارسی‌سازی رابط کاربری، نه ترجمهٔ ماشینی",
    date: "۱۴۰۵/۰۷/۰۳",
    read: "۹ دقیقه",
    href: "#",
  },
];

export const socials = [
  { label: "گیت‌هاب", href: "https://github.com/sirpasha", icon: "github" },
  { label: "ایکس", href: "https://x.com/pashaq", icon: "x" },
  { label: "تلگرام", href: "https://t.me/pashaq", icon: "telegram" },
  { label: "ایمیل", href: "mailto:hi@pashaq.ir", icon: "mail" },
] as const;
