# MedBook Klinika — To'liq Tibbiyot Sayti

## Xususiyatlar
- 3 til: O'zbek, Rus, Ingliz
- 12 ta bo'lim (Nevrologiya, Kardiologiya, Pediatriya va h.k.)
- 40+ doktor, har biri rasm, telefon, manzil bilan
- Login / Ro'yxatdan o'tish
- Qabulga yozilish → Telegram bot bildirishnomasi
- Google Maps integratsiyasi
- Responsive (mobil va kompyuter)

---

## Ishga Tushirish
```bash
cd doctor-booking
npm install
npm start
```
http://localhost:3000

---

## Telegram Bot Sozlash
`src/utils/telegram.js` faylini oching:

```js
const BOT_TOKEN = "123456789:AAF...";  // @BotFather dan oling
const CHAT_ID   = "123456789";          // getUpdates dan oling
```

### Qadamlar:
1. @BotFather → /newbot → TOKEN oling
2. Botga /start yuboring
3. https://api.telegram.org/bot<TOKEN>/getUpdates → chat.id

---

## Yangi doktor qo'shish
`src/data/doctors.js` faylida yangi obyekt qo'shing:

```js
{
  id: 99,
  categoryId: "cardiology",        // bo'lim id
  name: "Dr. Yangi Ism",
  initials: "YI",
  avatarBg: "1e3a8a",              // avatar rang (hex, # siz)
  specialty: { uz: "Kardiolog", ru: "Кардиолог", en: "Cardiologist" },
  phone: "+998 71 000 00 00",
  experience: 5,
  rating: 4.5,
  patients: 300,
  clinic: { uz: "MedBook Klinika", ru: "Клиника MedBook", en: "MedBook Clinic" },
  address: { uz: "Yunusobod, Amir Temur 108", ru: "Юнусабад, Амира Темура 108", en: "Yunusabad, Amir Temur 108" },
  mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
  schedule: ["09:00","10:00","14:00","15:00"],
  about: { uz: "...", ru: "...", en: "..." },
}
```

---

## Build
```bash
npm run build
```
`build/` papkasini Vercel, Netlify yoki boshqa hostingga yuklang.
