const { Client, GatewayIntentBits, Partials } = require("discord.js");
const config = require("./src/config");
const { registerCommands } = require("./src/commands/definitions");
const { setupCommandHandler } = require("./src/commands");
const { setupAutoTranslation } = require("./src/translation");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions
  ],
  partials: [
    Partials.Message,
    Partials.Channel,
    Partials.Reaction
  ]
});

client.once("clientReady", async () => {
  console.log("Bot ready");
  await registerCommands();
});

setupAutoTranslation(client);
setupCommandHandler(client);

console.log("🚀 Bot start...");
console.log("TOKEN exists:", !!config.token);
console.log("Bot ready !");

client.login(config.token)
  .then(() => console.log("✅ Connecté à Discord"))
  .catch(err => console.error("❌ Login error:", err));

