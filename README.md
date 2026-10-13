# Portfolio (React + WordPress)

Bu loyiha `React + Vite` frontend va `WordPress REST API` (headless CMS) kombinatsiyasida ishlaydi.

## Ishga tushirish

```bash
npm install
npm run dev
```

## Environment sozlamalari

`.env.example` asosida `.env` yarating:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_WORDPRESS_API_URL=https://your-site.com
VITE_WORDPRESS_PROJECTS_CATEGORY=projects
VITE_WORDPRESS_SERVICES_CATEGORY=services
VITE_WORDPRESS_TESTIMONIALS_CATEGORY=testimonials
```

## WordPress ulash qoidasi

`VITE_WORDPRESS_API_URL` uch xil formatni qabul qiladi:

- `https://your-site.com`
- `https://your-site.com/wp-json`
- `https://your-site.com/wp-json/wp/v2`

Frontend avtomatik ravishda to'g'ri REST endpointga normalizatsiya qiladi.

## Kontent manbasi

Frontend quyidagi tartibda kontentni oladi:

1. Agar WordPressda custom post type mavjud bo'lsa:
   - `projects`
   - `services`
   - `testimonials`
2. Aks holda, odatiy `posts` ichidan category slug bo'yicha oladi:
   - `VITE_WORDPRESS_PROJECTS_CATEGORY`
   - `VITE_WORDPRESS_SERVICES_CATEGORY`
   - `VITE_WORDPRESS_TESTIMONIALS_CATEGORY`
3. WordPress ishlamasa yoki bo'sh bo'lsa, frontend local fallback kontentni ko'rsatadi.

## Build

```bash
npm run build
```
