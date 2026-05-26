import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createAssignRoleTool(guild: Guild) {
  return tool({
    description: 'Assign a role to a user. Requires Manage Roles permission. Bot must be above the role in hierarchy.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID'),
      roleId: z.string().describe('The role ID to assign'),
      reason: z.string().optional().describe('Reason for assigning the role'),
    }),
    execute: async ({ userId, roleId, reason }) => {
      const member = await guild.members.fetch(userId);
      await member.roles.add(roleId, reason);
      return `Assigned <@&${roleId}> to <@${userId}>${reason ? ` | Reason: ${reason}` : ''}`;
    },
  });
}
