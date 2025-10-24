import { log } from "../utils/logger.js";

export default async (client) => {
  log(`Bot listo como ${client.user.tag}`);
  client.user.setPresence({
    activities: [{ name: "Farmeo RP", type: 3 }], // Watching
    status: "online"
  });
};
