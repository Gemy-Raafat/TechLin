# UniLearn LMS — TechLin Project

مشروع Learning Management System مبني بـ React + Vite + Tailwind CSS

---

## 🚀 تشغيل المشروع

افتح الـ terminal في مجلد **TechLin** وشغّل الأوامر دي بالترتيب:

### 1. تثبيت الـ dependencies
```bash
npm install
```

### 2. تشغيل الـ development server
```bash
npm run dev
```

### 3. افتح المتصفح على
```
http://localhost:5173
```

---

## 📁 هيكل المشروع

```
TechLin/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx        ← الكود الرئيسي كامل
│   ├── main.tsx       ← Entry point
│   └── index.css      ← Tailwind + Theme variables
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tsconfig.node.json
```

---

## 🔑 تسجيل الدخول

| Role    | اختار من الـ toggle |
|---------|---------------------|
| Student | Student             |
| Admin   | Admin               |

> ملاحظة: أي email وأي password يشتغل (demo mode)

---

## 📦 Tech Stack

- **React 18** + **TypeScript**
- **Vite 6** (dev server)
- **Tailwind CSS v4**
- **Recharts** (Charts & Analytics)
- **Lucide React** (Icons)
- **MUI** + **Radix UI** (Components)

---

## 🔨 Build للـ Production

```bash
npm run build
npm run preview
```
