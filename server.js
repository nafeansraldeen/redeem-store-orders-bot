
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 10000;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

app.get("/", (req, res) => {
  res.send("REDEEM STORE Orders Bot is running");
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

if (!BOT_TOKEN) {
  console.error("Missing TELEGRAM_BOT_TOKEN");
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN, {
  polling: true
});

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  bot.sendMessage(
    chatId,
    "مرحباً بك في نظام REDEEM STORE لإدارة الطلبات.\n\nتم تشغيل البوت بنجاح!"
  );
});

bot.onText(/\/chatid/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `Chat ID: ${msg.chat.id}`
  );
});

bot.on("polling_error", (error) => {
  console.error("Telegram polling error:", error.message);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`REDEEM STORE Bot running on port ${PORT}`);
});

