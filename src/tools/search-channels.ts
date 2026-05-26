import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createSearchChannelsTool(guild: Guild) {
  return tool({
    description: 'Search for text channels in the server by name or partial name. Returns matching channels with their ID and topic.',
    inputSchema: z.object({
      query: z.string().describe('The channel name or partial name to search for'),
    }),
    execute: async ({ query }) => {
      const q = (query as string).toLowerCase();
      const channels = guild.channels.cache.filter(
        c => c.isTextBased() && c.name.toLowerCase().includes(q),
      );

      if (channels.size === 0) return 'No channels found matching that query.';

      return channels.map(c =>
        `• **${c.name}** — <#${c.id}> | ID: \`${c.id}\`${'topic' in c && c.topic ? ` | Topic: ${(c.topic as string).slice(0, 60)}` : ''}`,
      ).join('\n');
    },
  });
}
