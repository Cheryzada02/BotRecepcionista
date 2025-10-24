import "dotenv/config";
import express from "express";
import { Client, GatewayIntentBits, Partials, Collection, Events } from "discord.js";
import ready from "./events/ready.js";
import guildMemberAdd from "./events/guildMemberAdd.js";
import guildMemberRemove from "./events/guildMemberRemove.js";
import guildBanAdd from "./events/guildBanAdd.js";
import { log, error } from "./utils/logger.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers // necesario para joins/leaves
  ],
  partials: [Partials.GuildMember, Partials.User]
});

// ——— Enlazar eventos ———
client.once(Events.ClientReady, () => ready(client));
client.on(Events.GuildMemberAdd, guildMemberAdd);
client.on(Events.GuildMemberRemove, guildMemberRemove);
client.on(Events.GuildBanAdd, guildBanAdd);

// ——— Autoping para Render (mantener vivo) ———
const app = express();
app.get("/", (_req, res) => res.status(200).send("OK - Farmeo RP Bot"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => log(`Healthcheck en puerto ${PORT}`));

// Píngate a ti mismo cada ~14 min si Render expone URL pública
const SELF_URL = process.env.RENDER_EXTERNAL_URL; // Render la inyecta en servicios web
if (SELF_URL) {
  setInterval(async () => {
    try {
      await fetch(SELF_URL).catch(() => null);
      log("Autoping →", SELF_URL);
    } catch {}
  }, 14 * 60 * 1000);
}

// ——— Login ———
const token = process.env.DISCORD_TOKEN;
if (!token) {
  error("Falta DISCORD_TOKEN en variables de entorno.");
  process.exit(1);
}
client.login(token).catch(error);
