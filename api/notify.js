/**
 * Vercel Serverless Function: Private Owner Notifications (/api/notify)
 * Keeps Telegram Bot Token, Chat ID, and Owner Email strictly in Vercel
 * Environment Variables so no visitor can see or access owner contact details.
 *
 * Set these Environment Variables in Vercel Project Settings:
 *   TELEGRAM_BOT_TOKEN  - Bot token from @BotFather
 *   TELEGRAM_CHAT_ID    - Your Chat ID from @userinfobot
 *   OWNER_EMAIL         - (Optional) Your email for FormSubmit alerts
 */
module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      body = {};
    }
  }

  const entry = {
    event: String(body.event || "ACTIVITY").slice(0, 60),
    name: String(body.name || "Unknown").slice(0, 80),
    phone: String(body.phone || "-").slice(0, 30),
    email: String(body.email || "-").slice(0, 120),
    plan: String(body.plan || "Free Plan").slice(0, 80),
    amount: String(body.amount || "-").slice(0, 30),
    ref: String(body.ref || "-").slice(0, 60),
    time: String(body.time || new Date().toISOString()).slice(0, 60)
  };

  const text = [
    "Spotify Clone Alert",
    `Event: ${entry.event}`,
    `Name: ${entry.name}`,
    `Mobile: ${entry.phone}`,
    `Email: ${entry.email}`,
    `Plan: ${entry.plan}`,
    `Amount: ${entry.amount}`,
    `Ref: ${entry.ref}`,
    `Time: ${entry.time}`
  ].join("\n");

  const tasks = [];

  const tgToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const tgChatId = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (tgToken && tgChatId) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${encodeURIComponent(tgToken)}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text })
      }).catch(() => null)
    );
  }

  const ownerEmail = (process.env.OWNER_EMAIL || "").trim();
  if (ownerEmail) {
    const siteOrigin = req.headers.origin || req.headers.referer || "https://spotify-clone-nine-livid.vercel.app";
    tasks.push(
      fetch(`https://formsubmit.co/ajax/${ownerEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Origin": siteOrigin,
          "Referer": siteOrigin
        },
        body: JSON.stringify({
          name: entry.name,
          email: entry.email.includes("@") ? entry.email : ownerEmail,
          message: text,
          _subject: `Spotify Clone: ${entry.event} (${entry.name})`,
          _captcha: "false",
          Event: entry.event,
          Mobile_Number: entry.phone,
          Plan: entry.plan,
          Amount: entry.amount,
          UTR_Ref: entry.ref,
          Time: entry.time
        })
      }).catch(() => null)
    );
  }

  await Promise.allSettled(tasks);
  // Always return neutral response so owner details stay invisible to visitors
  return res.status(200).json({ ok: true });
};
