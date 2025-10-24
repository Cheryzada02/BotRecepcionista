import { banEmbed } from "../utils/embeds.js";
import { log, error } from "../utils/logger.js";

export default async (ban) => {
  try {
    const channelId = process.env.BANLOG_CHANNEL_ID;
    if (!channelId) return;

    const channel = await ban.guild.channels.fetch(channelId).catch(() => null);
    if (!channel || !channel.isTextBased()) return;

    const embed = banEmbed({ user: ban.user, reason: ban.reason });
    await channel.send({ embeds: [embed] });
    log(`Ban log enviado para ${ban.user.tag}`);
  } catch (e) {
    error("Error en guildBanAdd:", e);
  }
};
