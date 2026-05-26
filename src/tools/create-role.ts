import { tool } from 'ai';
import { z } from 'zod';
import type { ColorResolvable, Guild } from 'discord.js';

export function createCreateRoleTool(guild: Guild) {
  return tool({
    description: 'Create a new role with an optional hex color. Requires Manage Roles permission.',
    inputSchema: z.object({
      name: z.string().describe('Name for the new role'),
      color: z.string().optional().describe('Hex color for the role (e.g. #FF0000)'),
      reason: z.string().optional().describe('Reason for creating the role'),
    }),
    execute: async ({ name, color, reason }) => {
      const role = await guild.roles.create({
        name,
        colors: {
          primaryColor: color ? parseInt(color.replace('#', ''), 16) : undefined as unknown as ColorResolvable,
        },
        reason,
      });
      return `Created role <@&${role.id}>`;
    },
  });
}
