# Nethum Digital · نيثوم الرقمية

موقع تعريفي ثابت (Static) لشركة **Nethum Digital**، بالعربية والإنجليزية، بدون خادم خلفي وبدون حزم بناء، يُنشر كما هو على GitHub Pages أو أي استضافة ثابتة.

A static marketing site for **Nethum Digital**, in Arabic and English, with no backend and no build step. Deploy it as-is on GitHub Pages or any static host.

الموقع المنشور: https://albeekcoder.github.io/nethum-digital/

---

## العربية

### المميزات
- صفحات: الرئيسية، من نحن، الخدمات، التخصصات (120 تخصصًا مع بحث وفلترة)، الأعمال، التقنيات، التواصل، الخصوصية، الشروط، و404.
- عربي أولًا مع RTL كامل، وإنجليزي LTR بزر تبديل.
- وضع داكن افتراضي ووضع فاتح، ويُحفظ الاختيار في المتصفح.
- تصميم متجاوب من الهاتف إلى الشاشات الكبيرة.
- زر واتساب عائم، ونموذج تواصل يفتح واتساب برسالة جاهزة (بدون خادم).
- SEO: وسوم وصف، Open Graph، sitemap.xml، robots.txt، أيقونة موقع.

### البنية
```
.
├── index.html               الصفحة الرئيسية
├── about.html               من نحن
├── services.html            الخدمات
├── specializations.html     التخصصات (بحث + فلترة)
├── portfolio.html           الأعمال
├── technologies.html        التقنيات
├── contact.html             التواصل
├── privacy.html             الخصوصية
├── terms.html               الشروط
├── 404.html                 صفحة الخطأ
├── css/app.css              كل الأنماط
├── js/app.js                اللغة، الوضع، التنقل، العرض
├── js/data.js               المحتوى: التخصصات، الخدمات، التقنيات، الأسئلة
├── assets/                  الأيقونة وصورة المشاركة
├── sitemap.xml, robots.txt
├── LICENSE, CONTRIBUTING.md, USER_GUIDE.md
└── package.json
```

### التشغيل محليًا
```bash
python3 -m http.server 8080
# أو
npm start
```
ثم افتح `http://localhost:8080`.

لا يحتاج الموقع `npm install` ولا أي تبعية: HTML + CSS + JavaScript فقط.

### النشر على GitHub Pages
1. أنشئ مستودعًا باسم `nethum-digital` وارفع الملفات.
2. من **Settings → Pages** اختر الفرع `main` والمجلد `/ (root)` ثم Save.
3. سيصبح الموقع على `https://<username>.github.io/nethum-digital/`.
4. لدومين مخصص: أضف ملف `CNAME` فيه النطاق، واضبط سجلات DNS عند مزوّد النطاق.

### التعديل
كل النصوص القابلة للتغيير المتكرر (التخصصات، الخدمات، التقنيات، الأسئلة الشائعة، الأعمال) في `js/data.js`. الشرح خطوة بخطوة في `USER_GUIDE.md`.

---

## English

### Features
- Pages: Home, About, Services, Specializations (120 items with search and filter), Work, Stack, Contact, Privacy, Terms, and 404.
- Arabic-first with full RTL, English LTR, one-tap language switch.
- Dark mode by default with a light mode, remembered in the browser.
- Responsive from phone to large screens.
- Floating WhatsApp button, and a contact form that opens WhatsApp with a pre-filled message (no backend).
- SEO: meta description, Open Graph, sitemap.xml, robots.txt, site icon.

### Requirements
None. Plain HTML, CSS and JavaScript: no `npm install`, no build.

### Run locally
```bash
python3 -m http.server 8080
```

### Deploy to GitHub Pages
1. Create a repository named `nethum-digital` and push the files.
2. In **Settings → Pages**, choose branch `main` and folder `/ (root)`, then Save.
3. The site is published at `https://<username>.github.io/nethum-digital/`.
4. For a custom domain, add a `CNAME` file with the domain and set the DNS records at your registrar.

### Editing
All repeatable content (specializations, services, technologies, FAQ, portfolio) lives in `js/data.js`. Step-by-step instructions are in `USER_GUIDE.md`.

---

## License
MIT, see `LICENSE`.
