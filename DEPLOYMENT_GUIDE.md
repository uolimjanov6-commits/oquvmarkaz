# 🚀 Deployment va Domen Biriktirish Yo'riqnomasi

## 📋 Domen Olish

### 1. Domen Provayderlar (Arzon Narxlarda)

#### O'zbekistonda:
- **UZREGISTRY.UZ** - .uz domenlari uchun
  - Narx: ~$15-25/yil
  - Masalan: educenter.uz

- **REG.UZ** - .uz domenlari
  - Narx: ~$12-20/yil
  - Masalan: myeducenter.uz

#### Xalqaro:
- **Namecheap** - Eng arzon
  - .com: ~$8-12/yil
  - .net: ~$10-15/yil
  - Masalan: educenter.uz

- **GoDaddy** - Mashhur provayder
  - .com: ~$12-18/yil
  - Ko'plab domen turlari

- **Cloudflare** - Arzon va xavfsiz
  - .com: ~$8-10/yil
  - DNS xizmatlari bepul

### 2. Domen Tanlash Maslahatlari

✅ **Yaxshi domen nomlari:**
- educenter.uz
- myeducenter.com
- learnpro.uz
- skillcenter.uz

❌ **Yomon domen nomlari:**
- educenter123456789.uz
- my-education-center-uzbekistan.com
- verylongdomainnamethatishardtoremember.uz

## 🌐 Hosting Tanlash

### 1. Bepul Hosting (Test uchun)

- **Vercel** - Eng yaxshi bepul hosting
  - 100GB bandwidth
  - Custom domain qo'llab-quvvatlaydi
  - SSL sertifikat bepul

- **Netlify** - Statik saytlar uchun
  - 100GB bandwidth
  - Custom domain
  - SSL sertifikat

- **GitHub Pages** - Open source loyihalar uchun
  - Bepul
  - Custom domain qo'llab-quvvatlaydi

### 2. Pullik Hosting (Production uchun)

- **DigitalOcean** - $5/oy
  - 1GB RAM, 25GB SSD
  - Global CDN
  - 24/7 qo'llab-quvvatlash

- **Vultr** - $2.50/oy
  - Eng arzon VPS
  - Yuqori performance

- **Linode** - $5/oy
  - Ishonchli xizmat
  - Yaxshi documentation

## 🔧 Vercel da Deploy Qilish (Tavsiya etiladi)

### 1. Vercel Account Yaratish

1. [vercel.com](https://vercel.com) ga kiring
2. GitHub yoki Google orqali ro'yxatdan o'ting
3. "New Project" tugmasini bosing

### 2. Loyihani Yüklash

1. **GitHub ga push qiling**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/educenter-website.git
git push -u origin main
```

2. **Vercel da import qiling**:
   - GitHub repository ni tanlang
   - Auto-deploy yoqilsin
   - Build settings:
     - Build Command: `npm run build`
     - Output Directory: `.`

### 3. Environment Variables Sozlash

Vercel dashboard da:
1. Project → Settings → Environment Variables
2. Quyidagilarni qo'shing:

```
TELEGRAM_BOT_TOKEN = your_bot_token_here
TELEGRAM_CHAT_ID = your_chat_id_here
NODE_ENV = production
```

### 4. Domen Biriktirish

1. **Vercel dashboard da**:
   - Project → Settings → Domains
   - "Add Domain" tugmasini bosing
   - Domen nomini kiriting (masalan: educenter.uz)

2. **DNS sozlash**:
   - Domen provayder paneliga kiring
   - DNS records qo'shing:
     ```
     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     
     Type: A
     Name: @
     Value: 76.76.19.61
     ```

## 🔧 Netlify da Deploy Qilish

### 1. Netlify Account Yaratish

1. [netlify.com](https://netlify.com) ga kiring
2. "Sign up" tugmasini bosing
3. GitHub orqali ro'yxatdan o'ting

### 2. Deploy Qilish

1. **Drag & Drop**:
   - Barcha fayllarni zip qiling
   - Netlify dashboard ga tortib tashlang

2. **Git Integration**:
   - "New site from Git" tugmasini bosing
   - GitHub repository ni tanlang
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.`

### 3. Domen Biriktirish

1. **Netlify dashboard da**:
   - Site → Domain settings → Custom domains
   - "Add custom domain" tugmasini bosing

2. **DNS sozlash**:
   ```
   Type: CNAME
   Name: www
   Value: your-site-name.netlify.app
   
   Type: A
   Name: @
   Value: 75.2.60.5
   ```

## 🔧 DigitalOcean da Deploy Qilish

### 1. Droplet Yaratish

1. [digitalocean.com](https://digitalocean.com) ga kiring
2. "Create Droplet" tugmasini bosing
3. Sozlamalar:
   - OS: Ubuntu 22.04
   - Plan: Basic ($5/oy)
   - Region: Amsterdam (Yevropa uchun eng yaqin)

### 2. Server Sozlash

1. **SSH orqali ulanish**:
```bash
ssh root@your_server_ip
```

2. **Node.js o'rnatish**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **PM2 o'rnatish**:
```bash
sudo npm install -g pm2
```

4. **Loyihani yüklash**:
```bash
git clone https://github.com/yourusername/educenter-website.git
cd educenter-website
npm install
```

5. **Environment variables sozlash**:
```bash
nano .env
# Quyidagilarni qo'shing:
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
NODE_ENV=production
```

6. **PM2 da ishga tushirish**:
```bash
pm2 start server.js --name "educenter"
pm2 startup
pm2 save
```

### 3. Nginx Sozlash

1. **Nginx o'rnatish**:
```bash
sudo apt update
sudo apt install nginx
```

2. **Configuration fayl yaratish**:
```bash
sudo nano /etc/nginx/sites-available/educenter
```

3. **Quyidagi konfiguratsiyani qo'shing**:
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

4. **Site ni yoqish**:
```bash
sudo ln -s /etc/nginx/sites-available/educenter /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 4. SSL Sertifikat (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## 🔧 DNS Sozlash (Umumiy)

### A Record (Root domain uchun)
```
Type: A
Name: @
Value: server_ip_address
TTL: 3600
```

### CNAME Record (www uchun)
```
Type: CNAME
Name: www
Value: your-domain.com
TTL: 3600
```

### MX Record (Email uchun, ixtiyoriy)
```
Type: MX
Name: @
Value: mail.your-domain.com
Priority: 10
TTL: 3600
```

## 📱 Mobile App (Ixtiyoriy)

Agar mobile app ham kerak bo'lsa:

1. **PWA (Progressive Web App)** yarating
2. **React Native** yoki **Flutter** ishlating
3. **Capacitor** yordamida web saytni mobile app ga aylantiring

## 🔒 Xavfsizlik Sozlamalari

### 1. SSL Sertifikat
- Barcha hosting provayderlar SSL sertifikat beradi
- Let's Encrypt bepul SSL sertifikat

### 2. Firewall
```bash
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### 3. Regular Updates
```bash
sudo apt update && sudo apt upgrade -y
```

## 📊 Monitoring va Analytics

### 1. Google Analytics
```html
<!-- index.html ga qo'shing -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 2. Uptime Monitoring
- **UptimeRobot** - Bepul uptime monitoring
- **Pingdom** - Performance monitoring

## 💰 Xarajatlar Hisobi

### Minimal Setup:
- Domen: $10-15/yil
- Vercel hosting: Bepul
- **Jami: $10-15/yil**

### Professional Setup:
- Domen: $15-25/yil
- DigitalOcean VPS: $60/yil
- SSL: Bepul
- **Jami: $75-85/yil**

## 🆘 Yordam va Qo'llab-quvvatlash

### Umumiy Muammolar:

1. **DNS propagatsiya** - 24-48 soat kutish kerak
2. **SSL sertifikat** - Bir necha daqiqa kutish kerak
3. **Server ishlamayapti** - Log fayllarni tekshiring

### Foydali Linklar:
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)

---

**Eslatma**: Bu yo'riqnoma umumiy ko'rsatma. Har bir hosting provayderning o'ziga xos sozlamalari bo'lishi mumkin. Har doim provayderning rasmiy dokumentatsiyasiga murojaat qiling.

**Muvaffaqiyatli deployment! 🎉**

