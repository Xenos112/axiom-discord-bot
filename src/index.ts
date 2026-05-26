import { Client, Events, GatewayIntentBits, ActivityType } from 'discord.js';
import type { Message } from 'discord.js';
import config from './bot.config.js';
import { handleMention } from './agent.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.DirectMessages,
  ],
});

client.once(Events.ClientReady, (c) => {
  console.log(`${c.user.tag} is online!`);
  c.user.setActivity('@mention me!', { type: ActivityType.Streaming });
});

client.on(Events.MessageCreate, async (message: Message) => {
  if (message.author.bot) return;

  if (!message.mentions.has(client.user!)) return;
  await handleMention(message as Message<true>);
});

if (!config.DISCORD_TOKEN) {
  console.error('DISCORD_BOT_TOKEN is not set in .env');
  process.exit(1);
}

client.login(config.DISCORD_TOKEN);
