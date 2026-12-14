# AGENTS.md

راهنمای ایجنت‌های کدنویس برای این ریپو. قبل از هر کار، این فایل را بخوان.

> **قاعدهٔ علامت‌گذاری:** هر ادعا در این فایل با ✅ (خودم در کد دیده‌ام) یا ⚠️ (تأیید نشده / باید چک شود) علامت خورده. به ⚠️ اعتماد نکن و اول خودت بررسی کن.

---

## 1. وضعیت بیلد — شکسته است ✅

آخرین خطای بیلد (GitHub Actions):

```
./src/app/api/admin/[table]/[id]/route.ts:2:10
Type error: Module '"@/lib/supabase"' has no exported member 'supabaseAdmin'.
```

**علت:** `supabaseAdmin` از `src/lib/supabase.ts` حذف شده، ولی بعضی routeها هنوز آن را ایمپورت می‌کنند.

فایل‌هایی که باید بررسی/اصلاح شوند:

| فایل | وضعیت |
|---|---|
| `src/app/api/admin/[table]/[id]/route.ts` | ✅ در لاگ بیلد ذکر شده |
| `src/app/api/admin/[table]/route.ts` | ⚠️ احتمالاً همان ایمپورت |
| `src/app/api/admin/settings/route.ts` | ⚠️ چک شود |
| `src/app/api/content/[table]/route.ts` | ⚠️ همان ایمپورت گزارش شده |
| `src/app/api/content/[table]/[id]/route.ts` | ⚠️ همان ایمپورت گزارش شده |

**قبل از هر کامیت** یک جست‌وجوی کامل بزن تا مطمئن شوی فایل دیگری جا نمانده:

```bash
grep -rn "supabaseAdmin" src/
```

---

## 2. نقشهٔ فایل‌های کلیدی ✅

| فایل | exports |
|---|---|
| `src/lib/supabase.ts` | `contentEndpoint`, `contentRequest`, `relay` |
| `src/lib/auth.ts` | `ADMIN_COOKIE`, `bearerToken`, `cookieValue`, `adminSession`, `isAgentRequest` |
| `src/lib/tables.ts` | `isTable`, `sanitize`, `slugify` |

⚠️ این فهرست کامل نیست. اگر تابعی لازم داشتی که اینجا نیست، اول فایل را بخوان — فرض نکن وجود ندارد.

**درس مهم:** قبلاً `isAgentRequest` را «حذف‌شده» گزارش کردم در حالی که وجود داشت. همیشه ایمپورت را با محتوای واقعی فایل تطبیق بده، نه از حافظه.

---

## 3. قرارداد تابع Edge سوپابیس ✅

داده از دیتابیس مستقیم خوانده/نوشته **نمی‌شود**. همه چیز از طریق تابع Edge به نام `content` می‌رود.

- پروژه: `Pashaq.ir` — ref: `jjantfgtkqmnwbwneycw`
- وضعیت: ACTIVE، `verify_jwt: false`
- **سورس تابع در این ریپو نیست** — روی سوپابیس دیپلوی شده. برای تغییر منطقش باید از داشبورد/CLI سوپابیس استفاده کرد، نه از این ریپو.

مسیرها:

| مسیر | رفتار |
|---|---|
| `GET /content/site` | دادهٔ عمومی سایت، بدون احراز هویت |
| `POST /content/login` | با رمز، توکن ۳۰ روزه می‌سازد |
| `GET` / `PUT /content/settings` | تنظیمات کلید-مقدار |
| `GET /content/<table>` | لیست با ترتیب `sort_order` |
| `POST /content/<table>` | ساخت؛ برای `posts` با اسلاگ تکراری، آپدیت می‌کند |
| `PATCH /content/<table>/<id>` | ویرایش |
| `DELETE /content/<table>/<id>` | حذف |

**جدول‌های مجاز:** `posts`, `projects`, `socials`, `stats`, `roles`

**احراز هویت داخل خود تابع است:**
- هدر `x-session` → هش SHA-256 در جدول `sessions`
- هدر `Authorization: Bearer <token>` → هش در جدول `api_tokens`

`contentRequest` مسیر را به این شکل می‌سازد:

```
<SUPABASE_URL>/functions/v1/content/<path>
```

پس `<table>` و `<table>/<id>` همان چیزی است که باید به `contentRequest` داده شود.

**پاک‌سازی دوباره:** تابع Edge خودش `sanitize`/`slugify`/`isTable` را اعمال می‌کند. این یعنی حذف این اعتبارسنجی از سمت Next.js باعث دور ریختن امنیت نمی‌شود — ولی بهتر است در سمت Next هم بماند.

---

## 4. الگوی جایگزینی `supabaseAdmin` ✅

| قبل (شکسته) | بعد (درست) |
|---|---|
| `supabaseAdmin()` + `db.from(table)` | `contentRequest(table, { auth: { bearer } })` |
| `NextResponse.json(...)` مستقیم | `relay(res)` |
| بررسی دسترسی دستی | `isAgentRequest(req)` یا `bearerToken(req)` |

---

## 5. سکرت‌ها — README قدیمی است ⚠️

`README.md` می‌گوید سه سکرت لازم است (`SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `AGENT_TOKEN`).

ولی `src/lib/supabase.ts` صریحاً می‌نویسد: «هیچ سکرت ممتازی لازم نیست، فقط `SUPABASE_URL`».

⚠️ این تناقض حل نشده. قبل از ست کردن سکرت روی Vercel/Cloudflare، `supabase.ts` را بخوان و README را اصلاح کن.

---

## 6. دیپلوی ✅

- بیلد: `@opennextjs/cloudflare` + `@opennextjs/aws`
- CI: GitHub Actions روی push به `main`
- فرمان بیلد محلی: `npm run build`

**قاعده:** قبل از push، حتماً `npm run build` را محلی اجرا کن. کامیت کردن بدون بیلد محلی = شکستن `main` و مصرف لاگ Action.

---

## 7. قواعد کار در این ریپو

1. **اول grep، بعد ویرایش.** هرگز بر اساس حافظه فرض نکن تابعی هست یا نیست:
   ```bash
   grep -rn "نام‌تابع" src/
   ```
2. **بیلد محلی قبل از push.** بدون استثنا.
3. **یک تغییر، یک کامیت.** فایل‌های مرتبط را با هم بفرست، ولی موضوع‌های بی‌ربط را قاطی نکن.
4. **حدس نزن.** اگر قرارداد یک API را نمی‌دانی، سورسش را پیدا کن یا از کاربر بپرس.
5. **علامت‌گذاری قطعیت.** در گزارش‌ها بنویس «تأییدشده» یا «تأییدنشده» — الکی مطمئن نباش.
6. **تغییر مسیر (routing) را با منطق (logic) قاطی نکن.** اول بیلد را سبز کن، بعد بازآرایی.

---

## 8. تاریخچهٔ خطاهای تکرارشده — تکرارشان نکن

| خطا | چه شد |
|---|---|
| ادعای «تابعی حذف شده» بدون خواندن فایل | `isAgentRequest` وجود داشت |
| ادعای «سورس تابع Edge در ریپو نیست، ۴۰۴» | روی سوپابیس بود و پیدا شد |
| پارامتر جست‌وجو را `q` فرستادم | `query` بود |
| سه بار «کامیت می‌کنم» و کامیت نشد | باید همان لحظه اجرا شود یا صریح گفته شود «نمی‌توانم» |

**درس مشترک:** هیچ‌کدام از این‌ها با هوش بیشتر حل نمی‌شد؛ با **خواندن قبل از ادعا** حل می‌شد.
