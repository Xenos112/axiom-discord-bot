import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createUnbanTool(guild: Guild) {
  return tool({
    description: 'Unban a user from the server by their user ID. Requires Ban Members permission.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID to unban'),
      reason: z.string().optional().describe('Reason for the unban'),
    }),
    execute: async ({ userId, reason }) => {
      await guild.members.unban(userId, reason);
      return `Unbanned <@${userId}>${reason ? ` | Reason: ${reason}` : ''}`;
    },
  });
}
