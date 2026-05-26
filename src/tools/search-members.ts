import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createSearchMembersTool(guild: Guild) {
  return tool({
    description: 'Search for members in the server by username or nickname. Returns matching users with their ID. Uses Discord API search so partial names work.',
    inputSchema: z.object({
      query: z.string().describe('The username, nickname, or partial name to search for'),
    }),
    execute: async ({ query }) => {
      const members = await guild.members.fetch({ query: query, limit: 10 });

      if (members.size === 0) return 'No members found matching that query.';

      return members.map(m =>
        `**${m.user.username}** - ID: \`${m.id}\`${m.nickname ? ` (aka ${m.nickname})` : ''} | Bot: ${m.user.bot ? 'Yes' : 'No'}`,
      ).join('\n');
    },
  });
}
