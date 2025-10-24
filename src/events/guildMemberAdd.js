import { welcomeEmbed } from "../utils/embeds.js";
import { log, error } from "../utils/logger.js";

export default async (member) => {
  try {
    const channelId = process.env.WELCOME_CHANNEL_ID;
    if (!channelId) return;

    const channel = await member.guild.channels.fetch(channelId).catch(() => null);
    if (!channel || !channel.isTextBased()) return;

    const embed = welcomeEmbed({ member: member.user, count: member.guild.memberCount });
    await channel.send({ content: `🎉 ¡${member.user} se unió!`, embeds: [embed] });
    log(`Bienvenida enviada para ${member.user.tag}`);
  } catch (e) {
    error("Error en guildMemberAdd:", e);
  }
};
