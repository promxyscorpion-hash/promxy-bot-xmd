
import express from "express";
import { Bot } from "grammy";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("PROMXY BOT XMD is running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    name: "PROMXY BOT XMD",
    version: "1.0.0"
  });
});

let bot = null;

if (process.env.BOT_TOKEN) {
  bot = new Bot(process.env.BOT_TOKEN);

  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🚀 Welcome to PROMXY BOT XMD!\n\n" +
      "Your WhatsApp automation platform.\n\n" +
      "📱 /connect - Connect WhatsApp\n" +
      "📊 /status - Check status\n" +
      "❓ /help - Get help\n" +
      "🔌 /disconnect - Disconnect"
    );
  });

  bot.command("help", async (ctx) => {
    await ctx.reply(
      "📖 PROMXY BOT XMD HELP\n\n" +
      "/start - Main menu\n" +
      "/connect - WhatsApp connection\n" +
      "/status - Connection status\n" +
      "/disconnect - Disconnect session"
    );
  });

  bot.command("connect", async (ctx) => {
    await ctx.reply(
      "📱 WhatsApp connection\n\n" +
      "The connection service is being prepared. " +
      "Please check back later."
    );
  });

  bot.command("status", async (ctx) => {
    await ctx.reply(
      "📊 PROMXY BOT XMD\n\n" +
      "Telegram Bot: Online\n" +
      "WhatsApp: Not connected"
    );
  });

  bot.command("disconnect", async (ctx) => {
    await ctx.reply(
      "No active WhatsApp session to disconnect."
    );
  });

  bot.catch((err) => {
    console.error("Telegram error:", err);
  });
}

app.listen(PORT, async () => {
  console.log(`PROMXY BOT XMD running on port ${PORT}`);

  if (bot) {
    try {
      await bot.start();
      console.log("Telegram bot started");
    } catch (error) {
      console.error("Telegram startup error:", error);
    }
  } else {
    console.log("BOT_TOKEN not configured");
  }
});
