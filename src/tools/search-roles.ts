import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createSearchRolesTool(guild: Guild) {
  return tool({
    description: 'Search for roles in the server by name or partial name. Returns matching roles with their ID, color, member count, and permissions.',
    inputSchema: z.object({
      query: z.string().describe('The role name or partial name to search for'),
    }),
    execute: async ({ query }) => {
      const roles = guild.roles.cache.filter(r =>
        r.name.toLowerCase().includes((query as string).toLowerCase()),
      );

      if (roles.size === 0) return 'No roles found matching that query.';

      return roles.map(r =>
        `• **${r.name}** — ID: \`${r.id}\` | Color: ${r.hexColor} | Members: ${r.members.size} | Position: ${r.position}`
      ).join('\n');
    },
  });
}
