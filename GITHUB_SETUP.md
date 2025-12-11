# GitHub Instructions for "المعمل السيد أحمد" Website

## 📋 خطوات الرفع على GitHub

### الطريقة 1️⃣: استخدام GitHub Desktop (الأسهل)

1. **تحميل GitHub Desktop**
   - اذهب إلى: https://desktop.github.com
   - حمّل وثبّت البرنامج

2. **فتح المجلد في GitHub Desktop**
   - افتح GitHub Desktop
   - اختر: `File` → `Add Local Repository`
   - اختر مجلد المشروع: `C:\Users\hp\Desktop\مجلد جديد`

3. **تسجيل الدخول**
   - اضغط `Sign in to GitHub.com`
   - أدخل بيانات حسابك

4. **إنشاء مستودع جديد**
   - في GitHub Desktop: `File` → `New Repository`
   - الاسم: `alsayyid-ahmed-ironworks`
   - الوصف: `موقع إلكتروني احترافي لمعمل السيد أحمد - تصنيع الحديد`
   - اختر المجلد الصحيح

5. **رفع المشروع**
   - اكتب رسالة في "Summary": `Initial commit: complete ironworks website`
   - اضغط `Commit to main`
   - اضغط `Publish repository`

---

### الطريقة 2️⃣: استخدام PowerShell (للمتقدمين)

تثبيت Git أولاً:
```powershell
# تحميل Chocolatey (إذا لم يكن مثبتاً)
iex ((New-Object System.Net.ServicePointManager).SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex(New-Object Net.WebClient).DownloadString('https://community.chocolatemy.org/install.ps1'))

# تثبيت Git
choco install git -y
```

بعد تثبيت Git:
```powershell
cd "C:\Users\hp\Desktop\مجلد جديد"

# تهيئة مستودع محلي
git init

# إضافة ملفات المشروع
git add .

# إنشاء أول commit
git commit -m "Initial commit: complete ironworks website"

# إضافة المستودع البعيد (غيّر USERNAME)
git remote add origin https://github.com/USERNAME/alsayyid-ahmed-ironworks.git

# دفع الملفات
git branch -M main
git push -u origin main
```

---

## 🔑 إنشاء مستودع على GitHub

### الخطوات:

1. **زيارة GitHub**
   - اذهب إلى: https://github.com/new
   - تسجيل الدخول (أنشئ حساباً إذا لم يكن لديك)

2. **إنشاء مستودع جديد**
   - الاسم: `alsayyid-ahmed-ironworks`
   - الوصف: `موقع إلكتروني احترافي لمعمل السيد أحمد - تصنيع الحديد`
   - اختر: `Public` (لمشاركة الموقع مع الآخرين)
   - ✅ لا تختر "Initialize this repository with README" (لديك واحد بالفعل)

3. **اضغط `Create repository`**

---

## 📤 شاركة رابط المستودع

بعد الرفع، ستحصل على رابط مستودعك:

```
https://github.com/USERNAME/alsayyid-ahmed-ironworks
```

**شارك هذا الرابط مع:**
- العملاء والزملاء
- وسائل التواصل الاجتماعي
- الموقع الرسمي للمعمل

---

## 📋 ملفات المشروع المرفوعة

```
✅ index.html           - الصفحة الرئيسية
✅ admin.html           - لوحة الإدارة
✅ styles.css           - التصميم
✅ script.js            - التفاعلات الأساسية
✅ admin.js             - تفاعلات الإدارة
✅ logo.svg             - الشعار
✅ server.js            - الخادم
✅ init_db.js           - تهيئة SQLite
✅ init_mysql.js        - تهيئة MySQL
✅ query_db.js          - استعلام البيانات
✅ package.json         - الاعتماديات
✅ .gitignore           - ملفات المتجاهلة
✅ README.md            - التعليمات
```

---

## 🔐 متغيرات البيئة (GitHub Secrets)

إذا كنت تريد استخدام GitHub Actions للنشر:

1. اذهب إلى: `Settings` → `Secrets` → `New repository secret`
2. أضف متغيراتك:
   - `MYSQL_HOST`
   - `MYSQL_USER`
   - `MYSQL_PASSWORD`
   - `MYSQL_DATABASE`

---

## 🚀 النشر على الإنترنت (Heroku/Vercel)

### Heroku (مجاني):

1. اذهب إلى: https://heroku.com
2. أنشئ تطبيق جديد
3. اربط مستودع GitHub
4. أضف متغيرات البيئة في `Config Vars`
5. اضغط `Deploy`

### Vercel (مجاني):

1. اذهب إلى: https://vercel.com
2. اختر `New Project`
3. اختر مستودع GitHub الخاص بك
4. أضف متغيرات البيئة
5. اضغط `Deploy`

---

## ❓ الأسئلة الشائعة

**س: هل يمكني جعل المستودع خاصاً؟**  
ج: نعم، اذهب إلى `Settings` → `Change repository visibility` → `Make private`

**س: كيف أحديث الموقع على GitHub؟**  
ج: غيّر الملفات محلياً، ثم استخدم GitHub Desktop أو:
```bash
git add .
git commit -m "وصف التعديلات"
git push
```

**س: هل يمكني دعوة أشخاص للتعاون؟**  
ج: نعم، في `Settings` → `Collaborators` → `Add people`

---

**آخر تحديث:** 11 ديسمبر 2025
