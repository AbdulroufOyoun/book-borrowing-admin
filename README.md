# نظام استعارة الكتب — لوحة الإدارة

واجهة ويب عربية (RTL) لإدارة المكتبة: تسجيل دخول المسؤول، لوحة تحكم، الكتب، التصنيفات، الطلبيات، والتقارير.  
مبنية بـ **React 19 + TypeScript + Vite + Tailwind CSS v4**، مع طبقة API قابلة للربط بخادم حقيقي أو بيانات تجريبية (Mock).

التصميم مرجعي من ملف **Book Borrowing App – UI/UX** (Figma / PDF).

---

## المتطلبات

| الأداة | الإصدار الموصى به |
|--------|-------------------|
| [Node.js](https://nodejs.org/) | 20 LTS أو أحدث |
| npm | يأتي مع Node |

تحقق من التثبيت:

```bash
node -v
npm -v
```

---

## التثبيت

1. **استنساخ المستودع** (بعد رفعه على GitHub):

```bash
git clone https://github.com/AbdulroufOyoun/book-borrowing-admin.git
cd book-borrowing-admin
```

2. **تثبيت الاعتماديات**:

```bash
npm install
```

3. **إعداد البيئة** — انسخ الملف النموذجي وعدّل عند الحاجة:

```bash
copy .env.example .env
```

على Linux / macOS:

```bash
cp .env.example .env
```

| المتغير | الوصف | القيمة الافتراضية |
|---------|--------|-------------------|
| `VITE_USE_MOCK` | `true` = بيانات تجريبية بدون خادم | `true` |
| `VITE_API_URL` | عنوان الـ API عند `VITE_USE_MOCK=false` | `http://localhost:3000/api` |

---

## التشغيل (بيئة التطوير)

```bash
npm run dev
```

افتح المتصفح على:

- **http://localhost:5173/**

سيتم توجيهك إلى تسجيل الدخول أو لوحة التحكم حسب الجلسة.

### حساب تجريبي (وضع Mock)

| الحقل | القيمة |
|--------|--------|
| البريد / الجوال | `admin@library.sy` |
| كلمة المرور | أي قيمة (مثل `password`) |

### المسارات الرئيسية

| المسار | الوصف |
|--------|--------|
| `/login` | تسجيل دخول المسؤول |
| `/dashboard` | لوحة التحكم |
| `/dashboard/books` | إدارة الكتب |
| `/dashboard/books/new` | إضافة كتاب |
| `/dashboard/categories` | التصنيفات |
| `/dashboard/orders` | الطلبيات |
| `/dashboard/orders/1024` | تفاصيل طلب (مثال) |
| `/dashboard/reports` | التقارير |

---

## أوامر أخرى

```bash
# بناء نسخة الإنتاج
npm run build

# معاينة نسخة الإنتاج محلياً
npm run preview

# فحص Lint
npm run lint
```

بعد `npm run build`، الملفات الجاهزة للنشر تكون في مجلد `dist/`.

---

## هيكل المشروع (مختصر)

```
src/
  app/              # Router وروابط التنقل
  api/              # عقود، mocks، وخدمات HTTP
  components/       # واجهة مشتركة ولوحة التحكم
  features/auth/    # المصادقة
  pages/            # صفحات التطبيق
  styles/tokens.css # ألوان وتصميم Figma
```

---

## ربط API حقيقي

1. عيّن `VITE_USE_MOCK=false` في `.env`.
2. عدّل `VITE_API_URL` ليطابق خادمك.
3. نفّذ العقود في `src/api/contracts/` على الـ backend.

---

## الترخيص

مشروع تعليمي / تسليم مهمة — راجع صاحب المستودع لشروط الاستخدام.