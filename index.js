const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Wenn der Bot bereit ist
client.once('ready', () => {
  console.log(`✅ Eingeloggt als ${client.user.tag}`);
});

// Wenn jemand eine Nachricht sendet
client.on('messageCreate', async (message) => {
  // Eigene Nachrichten ignorieren
  if (message.author.bot) return;

  // Wenn jemand "hallo" schreibt
  if (message.content.toLowerCase().includes("hallo")) {
    await message.reply(`Hallo ${message.author.username}! 👋`);
  }

  // Wenn jemand "!ping" schreibt
  if (message.content === "!ping") {
    await message.reply("Pong! 🏓");
  }
});

// Bot starten
client.login(process.env.BOT_TOKEN);
