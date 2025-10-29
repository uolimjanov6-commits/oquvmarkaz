# EduCenter - Professional O'quv Markaz

Bu professional o'quv markaz veb-sayti bo'lib, kurslar haqida ma'lumot berish, ro'yxatdan o'tish va adminlar bilan bog'lanish imkonini beradi.

## 🚀 Xususiyatlari

- **Responsive Dizayn**: Barcha qurilmalarda mukammal ko'rinish
- **Animatsiyalar**: Professional animatsiyalar va effektlar
- **Kurslar**: 10 ta turli kurslar haqida ma'lumot
- **Telegram Integratsiyasi**: Yangi arizalar avtomatik Telegram'ga yuboriladi
- **Database**: Barcha ma'lumotlar SQLite bazasida saqlanadi
- **Modal Oynalar**: Kurslar haqida batafsil ma'lumot
- **Kontakt Formasi**: Adminlar bilan bog'lanish imkoniyati

## 📋 Kurslar

1. **Web Development** - 6 oy
2. **Mobile Development** - 8 oy  
3. **UI/UX Design** - 4 oy
4. **Python Programming** - 5 oy
5. **JavaScript** - 6 oy
6. **React Development** - 4 oy
7. **Node.js** - 5 oy
8. **Database Management** - 3 oy
9. **Cybersecurity** - 6 oy
10. **Digital Marketing** - 4 oy

## 🛠️ Texnologiyalar

### Frontend
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts

### Backend
- Node.js
- Express.js
- SQLite3
- Axios (Telegram API)

## 📦 O'rnatish

1. **Repozitoriyani klonlang**:
```bash
git clone https://github.com/yourusername/educenter-website.git
cd educenter-website
```

2. **Dependencies o'rnating**:
```bash
npm install
```

3. **Environment variables sozlang**:
```bash
# .env fayl yarating
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
PORT=3000
```

4. **Serverni ishga tushiring**:
```bash
npm start
```

5. **Brauzerda oching**:
```
http://localhost:3000
```

## 🤖 Telegram Bot Sozlash

1. **Bot yarating**:
   - @BotFather ga murojaat qiling
   - `/newbot` buyrug'ini yuboring
   - Bot nomini va username'ni kiriting
   - Bot token'ni oling

2. **Chat ID ni oling**:
   - Bot'ga `/start` yuboring
   - Bu URL'ni oching: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
   - Chat ID ni toping

3. **Environment variables ga qo'shing**:
```env
TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=123456789
```

## 🌐 Deployment

### Heroku da deploy qilish

1. **Heroku CLI o'rnating**
2. **Heroku app yarating**:
```bash
heroku create your-app-name
```

3. **Environment variables sozlang**:
```bash
heroku config:set TELEGRAM_BOT_TOKEN=your_token
heroku config:set TELEGRAM_CHAT_ID=your_chat_id
```

4. **Deploy qiling**:
```bash
git push heroku main
```

### Vercel da deploy qilish

1. **Vercel CLI o'rnating**:
```bash
npm i -g vercel
```

2. **Deploy qiling**:
```bash
vercel --prod
```

### Netlify da deploy qilish

1. **Netlify ga kiring**
2. **Drag & Drop** bilan fayllarni yuklang
3. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.`

## 🔧 Konfiguratsiya

### Database
SQLite3 database avtomatik yaratiladi. Agar boshqa database ishlatmoqchi bo'lsangiz, `server.js` faylida o'zgartiring.

### Telegram
Telegram xabarlarini o'zgartirish uchun `sendToTelegram` funksiyasini tahrirlang.

### Styling
CSS fayllarini `styles.css` da o'zgartiring.

## 📱 Responsive Design

Sayt barcha qurilmalarda mukammal ishlaydi:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Animatsiyalar

- Fade in/out effektlari
- Hover animatsiyalari
- Scroll animatsiyalari
- Loading spinner
- Modal animatsiyalari

## 📊 API Endpoints

- `GET /` - Bosh sahifa
- `POST /api/submit-course` - Kursga ro'yxatdan o'tish
- `POST /api/contact` - Kontakt formasi
- `GET /api/courses` - Kurslar ro'yxati
- `GET /api/submissions` - Arizalar ro'yxati (admin)
- `GET /api/contacts` - Kontaktlar ro'yxati (admin)
- `PUT /api/submissions/:id/status` - Ariza statusini yangilash

## 🔒 Xavfsizlik

- Input validation
- CORS sozlash
- Error handling
- SQL injection himoyasi
- XSS himoyasi

## 🐛 Troubleshooting

### Umumiy muammolar

1. **Server ishlamayapti**:
   - Port bandligini tekshiring
   - Dependencies to'liq o'rnatilganligini tekshiring

2. **Telegram xabarlar kelmayapti**:
   - Bot token va chat ID ni tekshiring
   - Bot'ga `/start` yuboring

3. **Database xatoligi**:
   - SQLite3 to'liq o'rnatilganligini tekshiring
   - Fayl yozish huquqlarini tekshiring

## 📞 Qo'llab-quvvatlash

Agar muammo yuz bersa, GitHub Issues orqali xabar bering.

## 📄 Lisans

MIT License - batafsil ma'lumot uchun LICENSE faylini ko'ring.

## 👥 Mualliflar

- **EduCenter Team** - Dastlabki ishlanma

## 🔄 Yangilanishlar

### v1.0.0
- Dastlabki versiya
- 10 ta kurs
- Telegram integratsiyasi
- Responsive dizayn
- Database integratsiyasi

---

**EduCenter** - Professional ta'lim, muvaffaqiyatli kelajak! 🎓

