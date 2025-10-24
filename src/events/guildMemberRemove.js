import { farewellEmbed } from "../utils/embeds.js";
import { log, error } from "../utils/logger.js";

export default async (member) => {
  try {
    const channelId = process.env.FAREWELL_CHANNEL_ID;
    if (!channelId) return;

    const channel = await member.guild.channels.fetch(channelId).catch(() => null);
    if (!channel || !channel.isTextBased()) return;

    const user = member.user ?? (await member.client.users.fetch(member.id).catch(() => null));
    if (!user) return;

    const embed = farewellEmbed({ user, count: member.guild.memberCount });
    await channel.send({ content: `👋 ${user.username} ya no está en el servidor.`, embeds: [embed] });
    log(`Despedida enviada para ${user.tag}`);
  } catch (e) {
    error("Error en guildMemberRemove:", e);
  }
};
