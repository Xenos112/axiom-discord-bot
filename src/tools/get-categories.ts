import { tool } from 'ai';
import { z } from 'zod';
import { ChannelType, type Guild } from 'discord.js';

export function createGetCategoriesTool(guild: Guild) {
  return tool({
    description: 'Get a list of all categories in the server. Returns category name and ID.',
    inputSchema: z.object({}),
    execute: async () => {
      const categories = guild.channels.cache.filter(
        c => c.type === ChannelType.GuildCategory,
      );

      if (categories.size === 0) return 'No categories found in this server.';

      return categories.map(c =>
        `• **${c.name}** — ID: \`${c.id}\` | Channels: ${c.children.cache.size}`
      ).join('\n');
    },
  });
}