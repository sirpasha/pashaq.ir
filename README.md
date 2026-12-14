# pashaq.ir

سایت شخصی پاشا قمی — Next.js روی Cloudflare Workers، محتوا از Supabase.

## متغیرهای محیطی

| نام | نوع | توضیح |
| --- | --- | --- |
| `SUPABASE_URL` | var | آدرس پروژهٔ سوپابیس (در `wrangler.jsonc`) |
| `SUPABASE_SERVICE_ROLE_KEY` | secret | کلید service role — فقط سمت سرور |
| `ADMIN_PASSWORD` | secret | رمز ورود پنل `/login` |
| `AGENT_TOKEN` | secret | توکن ایجنت برای `/api/content/*` |

```bash
wrangler secret put SUPABASE_SERVICE_ROLE_KEY
wrangler secret put ADMIN_PASSWORD
wrangler secret put AGENT_TOKEN
```

## پنل مدیریت

`/login` → `/admin`. بخش‌ها: نوشته‌ها (ادیتور مارک‌داون با پیش‌نمایش)، شبکه‌های اجتماعی،
پروژه‌ها، آمار، نقش‌ها و تنظیمات هیرو/پروفایل.

## API ایجنت

همهٔ درخواست‌ها با `Authorization: Bearer $AGENT_TOKEN`.

```bash
# ساخت یا به‌روزرسانی نوشته (بر اساس slug یکتا می‌شود)
curl -X POST https://pashaq.ir/api/content/posts \
  -H "Authorization: Bearer $AGENT_TOKEN" \
  -H "content-type: application/json" \
  -d '{
    "title": "عنوان نوشته",
    "slug": "post-slug",
    "excerpt": "خلاصه",
    "body": "## تیتر\n\nمتن مارک‌داون",
    "date": "۱۴۰۵/۰۹/۲۳",
    "read": "۵ دقیقه",
    "published": true
  }'

# فهرست نوشته‌ها
curl https://pashaq.ir/api/content/posts -H "Authorization: Bearer $AGENT_TOKEN"

# ویرایش / حذف با شناسه
curl -X PATCH https://pashaq.ir/api/content/posts/<id> -H "Authorization: Bearer $AGENT_TOKEN" -d '{"published": false}'
curl -X DELETE https://pashaq.ir/api/content/posts/<id> -H "Authorization: Bearer $AGENT_TOKEN"
```

جدول‌های مجاز: `posts`, `projects`, `socials`, `stats`, `roles`.

## توسعه

```bash
npm install
npm run dev
npm run deploy
```
