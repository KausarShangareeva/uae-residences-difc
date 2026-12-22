const express = require("express");
const rateLimit = require("express-rate-limit");
const { validateLead } = require("../utils/validateLead");
const telegram = require("../utils/telegram");
const { getPool } = require("../db");

const router = express.Router();

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

const clip = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

async function saveLead(lead) {
  const db = getPool();
  if (!db) return false;
  try {
    await db.query(
      `
      INSERT INTO leads (full_name, email, phone, message, source, contact_method, page)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      `,
      [
        lead.fullName,
        lead.email || null,
        lead.phone,
        lead.message,
        lead.source,
        lead.contactMethod,
        lead.page,
      ],
    );
    return true;
  } catch (error) {
    console.error("Database insert error:", error.message);
    return false;
  }
}

async function notify(lead) {
  try {
    const result = await telegram.sendToTelegram(lead);
    if (!result.success) console.error("Telegram error:", result.error);
    return result.success;
  } catch (error) {
    console.error("Telegram error:", error.message);
    return false;
  }
}

// POST /api/leads - Create new lead
router.post("/", leadLimiter, async (req, res) => {
  const body = req.body || {};
  const validation = validateLead(body);
  if (!validation.valid) {
    return res.status(400).json({ success: false, errors: validation.errors });
  }

  const lead = {
    fullName: clip(body.fullName, 100),
    email: clip(body.email, 200),
    phone: clip(body.phone, 20),
    message: clip(body.message, 2000),
    source: clip(body.source, 300) || "website",
    contactMethod: clip(body.contactMethod, 20),
    page: clip(body.page, 300),
  };

  // A stored lead is safe, so the visitor does not wait for Telegram.
  // Without a database the message in Telegram is the only copy, so we wait for it.
  const saved = await saveLead(lead);
  const sent = saved ? (notify(lead), true) : await notify(lead);

  if (!sent) {
    return res.status(502).json({
      success: false,
      message: "Your request was not sent. Please contact us by phone or WhatsApp.",
    });
  }

  return res
    .status(201)
    .json({ success: true, message: "Lead submitted successfully" });
});

module.exports = router;
