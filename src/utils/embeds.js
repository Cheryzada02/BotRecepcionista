import { EmbedBuilder } from "discord.js";

const brand = process.env.BRAND_NAME || "Farmeo RP";

export const welcomeEmbed = ({ member, count }) => {
  const img = process.env.WELCOME_IMAGE_URL || null;
  return new EmbedBuilder()
    .setColor(0x00d084)
    .setTitle(`¡Bienvenid@ a ${brand}!`)
    .setDescription(
      [
        `Hey ${member}, ¡nos alegra verte por aquí!`,
        "Pasa por **#reglas** y **#roles** para empezar.",
        `Ahora somos **${count}** en la familia 🚗🌴`
      ].join("\n")
    )
    .setThumbnail(member.displayAvatarURL({ size: 256 }))
    .setImage(img)
    .setFooter({ text: `${brand} · Disfruta tu estancia` })
    .setTimestamp();
};

export const farewellEmbed = ({ user, count }) => {
  const img = process.env.FAREWELL_IMAGE_URL || null;
  return new EmbedBuilder()
    .setColor(0xff6b6b)
    .setTitle(`👋 ¡Hasta luego!`)
    .setDescription(
      [
        `${user.tag} ${user.bot ? "(bot) " : ""}ha salido del servidor o fue expulsad@.`,
        `Seguimos siendo **${count}** miembros.`
      ].join("\n")
    )
    .setThumbnail(user.displayAvatarURL({ size: 256 }))
    .setImage(img)
    .setFooter({ text: `${brand} · ¡Las puertas quedan abiertas!` })
    .setTimestamp();
};

export const banEmbed = ({ user, reason }) =>
  new EmbedBuilder()
    .setColor(0x8a2be2)
    .setTitle("🚫 Usuario baneado")
    .addFields(
      { name: "Usuario", value: `${user.tag} (${user.id})`, inline: false },
      { name: "Motivo", value: reason || "No especificado", inline: false }
    )
    .setThumbnail(user.displayAvatarURL({ size: 256 }))
    .setFooter({ text: `${brand} · Moderación` })
    .setTimestamp();
