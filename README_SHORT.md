# المعمل السيد أحمد - موقع إلكتروني احترافي

**موقع عصري وكامل لمعمل تصنيع الحديد مع لوحة إدارة متقدمة للطلبات**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/Node.js-14+-green.svg)
![Platform](https://img.shields.io/badge/Platform-Web-orange.svg)

---

## ✨ الميزات الرئيسية

### 🌐 الصفحة الرئيسية
- ✅ تصميم احترافي وحديث (RTL عربي)
- ✅ عرض الخدمات والمشروعات
- ✅ نموذج طلب عرض سعر (Modal)
- ✅ نموذج التواصل المباشر
- ✅ تأثيرات حركة جذابة
- ✅ استجابة كاملة (Mobile Responsive)

### 📊 لوحة الإدارة
- ✅ عرض جميع الطلبات في جدول (خلفية سوداء)
- ✅ بحث فوري بالاسم/الهاتف/الإيميل
- ✅ إحصائيات الطلبات (إجمالي + اليوم + جديد)
- ✅ حذف الطلبات
- ✅ إشعارات صوتية + نافذة المتصفح
- ✅ تحديث تلقائي كل 5 ثوانٍ

### 💾 قاعدة البيانات
- ✅ SQLite (افتراضي - محلي)
- ✅ MySQL (اختياري - إنتاج)

---

## 🚀 التثبيت السريع

```bash
# 1. استنساخ المستودع
git clone https://github.com/yourusername/alsayyid-ahmed-ironworks.git
cd alsayyid-ahmed-ironworks

# 2. تثبيت الاعتماديات
npm install

# 3. تهيئة قاعدة البيانات
npm run init-db

# 4. تشغيل الخادم
npm start
```

**الموقع متاح على:**
```
http://localhost:50000
```

---

## 📖 الاستخدام

### الصفحة الرئيسية
```
http://localhost:50000
```

### لوحة الإدارة
```
http://localhost:50000/admin.html
```

---

## 🛠️ التكوين

### استخدام MySQL بدلاً من SQLite
```powershell
# ضبط متغيرات البيئة
$env:MYSQL_HOST='localhost'
$env:MYSQL_USER='root'
$env:MYSQL_PASSWORD='password'
$env:MYSQL_DATABASE='ironworks'

# تهيئة قاعدة البيانات
npm run init-mysql

# تشغيل الخادم
npm start
```

---

## 📦 الاعتماديات

- **Express** - خادم HTTP
- **SQLite3** - قاعدة بيانات محلية
- **MySQL2** - قاعدة بيانات إنتاج
- **CORS** - معالجة الطلبات

---

## 🔌 API REST

| الطريقة | المسار | الوصف |
|--------|--------|------|
| POST | `/api/orders` | إرسال طلب جديد |
| GET | `/api/orders` | الحصول على الطلبات |
| DELETE | `/api/orders/:id` | حذف طلب |

---

## 📋 ملفات المشروع

```
📁 المشروع
├── 📄 index.html          - الصفحة الرئيسية
├── 📄 admin.html          - لوحة الإدارة
├── 🎨 styles.css          - التصميم
├── 🔧 script.js           - تفاعلات الصفحة
├── 📊 admin.js            - تفاعلات الإدارة
├── 🖼️ logo.svg            - الشعار
├── 🖥️ server.js           - الخادم
├── 🗄️ init_db.js          - تهيئة SQLite
├── 🗄️ init_mysql.js       - تهيئة MySQL
├── 🔍 query_db.js         - استعلام البيانات
├── 📦 package.json        - الاعتماديات
└── 📋 README.md           - هذا الملف
```

---

## 🔐 ملاحظات الأمان

⚠️ قبل النشر على الإنترنت:
1. أضف مصادقة لصفحة الإدارة
2. أمّن API بـ CORS والمصادقة
3. استخدم HTTPS
4. احم بيانات قاعدة البيانات

---

## 📞 التواصل

- **البريد الإلكتروني**: [أضف بريدك]
- **الهاتف**: [أضف رقمك]
- **الموقع**: http://localhost:50000

---

## 📄 الترخيص

MIT License - شاهد LICENSE للتفاصيل

---

**تم التطوير:** 11 ديسمبر 2025 ✨
