import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createRemoveRoleTool(guild: Guild) {
  return tool({
    description: 'Remove a role from a user. Requires Manage Roles permission.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID'),
      roleId: z.string().describe('The role ID to remove'),
      reason: z.string().optional().describe('Reason for removing the role'),
    }),
    execute: async ({ userId, roleId, reason }) => {
      const member = await guild.members.fetch(userId);
      await member.roles.remove(roleId, reason);
      return `Removed <@&${roleId}> from <@${userId}>${reason ? ` | Reason: ${reason}` : ''}`;
    },
  });
}
