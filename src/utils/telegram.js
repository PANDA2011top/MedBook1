// ═══════════════════════════════════════════════════════════════
//  @brondoktorbot — Telegram Bot Sozlamalari
//
//  QANDAY SOZLASH:
//  1. Telegramda @brondoktorbot ga /start yuboring
//  2. @BotFather ga yozing → /mybots → @brondoktorbot →
//     API Token → tokenni ko'chiring
//  3. Quyidagi BOT_TOKEN ga o'sha tokenni yozing
//
//  CHAT_ID OLISH:
//  Brauzerda oching:
//  https://api.telegram.org/bot<SIZNING_TOKEN>/getUpdates
//  "chat":{"id": XXXXXXXX} — shu raqam CHAT_ID
// ═══════════════════════════════════════════════════════════════

// ⬇️ SHU YERGA O'Z TOKENINGIZNI YOZING
const BOT_TOKEN = "YOUR_BRONDOKTORBOT_TOKEN_HERE";

// ⬇️ SHU YERGA CHAT ID YOZING (shaxsiy chat yoki guruh)
const CHAT_ID = "YOUR_CHAT_ID_HERE";

// ─────────────────────────────────────────────────────────────

export async function sendTelegramNotification({
  doctor,
  user,
  date,
  time,
  complaint,
  lang,
  bookingId,
}) {
  if (
    BOT_TOKEN === "YOUR_BRONDOKTORBOT_TOKEN_HERE" ||
    CHAT_ID === "YOUR_CHAT_ID_HERE"
  ) {
    console.warn(
      "⚠️ @brondoktorbot sozlanmagan!\n" +
        "src/utils/telegram.js faylida BOT_TOKEN va CHAT_ID ni kiriting."
    );
    return { success: false, reason: "not_configured" };
  }

  const formattedDate = new Date(date).toLocaleDateString("ru-RU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const langLabel =
    lang === "uz"
      ? "🇺🇿 O'zbek"
      : lang === "ru"
      ? "🇷🇺 Русский"
      : "🇬🇧 English";

  const now = new Date();
  const orderTime = now.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // ── Chiroyli xabar matni ──
  const message = `
🏥 *YANGI QABUL — MedBook Klinika*
━━━━━━━━━━━━━━━━━━━━━━
🆔 *Buyurtma №:* ${bookingId}
🕐 *Yuborilgan:* ${orderTime}
🌐 *Til:* ${langLabel}

👤 *BEMOR MA'LUMOTLARI*
├ Ismi: *${user.name}*
└ Telefon: *${user.phone}*

🩺 *DOKTOR MA'LUMOTLARI*
├ Ismi: *${doctor.name}*
├ Bo'lim: *${doctor.specialty}*
└ Tel: *${doctor.phone}*

📅 *QABUL VAQTI*
├ Sana: *${formattedDate}*
└ Soat: *${time}*
${complaint ? `\n📝 *Shikoyat:*\n${complaint}` : ""}
━━━━━━━━━━━━━━━━━━━━━━
✅ _Muvaffaqiyatli band qilindi_
  `.trim();

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error("Telegram xato:", err);
      return { success: false, reason: err };
    }

    return { success: true };
  } catch (err) {
    console.error("Telegram yuborishda xato:", err);
    return { success: false, reason: err.message };
  }
}

// Buyurtma ID generatsiya
export function generateBookingId() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `MB-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(
    now.getDate()
  )}-${String(Date.now()).slice(-5)}`;
}
