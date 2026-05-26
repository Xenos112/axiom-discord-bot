import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createDeleteRoleTool(guild: Guild) {
  return tool({
    description: 'Delete a role by its ID. Requires Manage Roles permission.',
    inputSchema: z.object({
      roleId: z.string().describe('The ID of the role to delete'),
      reason: z.string().optional().describe('Reason for deleting the role'),
    }),
    execute: async ({ roleId, reason }) => {
      const role = guild.roles.cache.get(roleId);
      if (!role) throw new Error('Role not found. Make sure the role ID is correct.');
      await role.delete(reason);
      return `Deleted role "${role.name}"`;
    },
  });
}
