
import express from "express";
import { Bot } from "grammy";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/public/index.html");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    name: "PROMXY BOT XMD",
    version: "1.0.0"
  });
});

if (process.env.BOT_TOKEN) {
  const bot = new Bot(process.env.BOT_TOKEN);

  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🚀 Welcome to PROMXY BOT XMD!\n\n" +
      "/connect - Connect WhatsApp\n" +
      "/status - Check status\n" +
      "/help - Get help\n" +
      "/disconnect - Disconnect"
    );
  });

  bot.command("help", async (ctx) => {
    await ctx.reply("Welcome to PROMXY BOT XMD Help!");
  });

  bot.command("connect", async (ctx) => {
    await ctx.reply("WhatsApp connection service is being prepared.");
  });

  bot.command("status", async (ctx) => {
    await ctx.reply("📊 PROMXY BOT XMD\nTelegram: Online\nWhatsApp: Not connected");
  });

  bot.command("disconnect", async (ctx) => {
    await ctx.reply("No active WhatsApp session.");
  });

  bot.catch((err) => console.error("Telegram error:", err));

  bot.start().catch((err) => {
    console.error("Telegram startup error:", err);
  });
}

app.listen(PORT, () => {
  console.log(`PROMXY BOT XMD running on port ${PORT}`);
});
