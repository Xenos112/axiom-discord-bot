import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createBanTool(guild: Guild) {
  return tool({
    description: 'Ban a user from the server by their user ID. Requires Ban Members permission.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID to ban'),
      reason: z.string().optional().describe('Reason for the ban'),
      deleteMessageDays: z.number().min(0).max(7).optional().describe('Delete messages from the past N days (0-7)'),
    }),
    execute: async ({ userId, reason, deleteMessageDays }) => {
      await guild.members.ban(userId, {
        reason,
        deleteMessageSeconds: deleteMessageDays ? deleteMessageDays * 86400 : undefined,
      });
      return `Banned <@${userId}>${reason ? ` | Reason: ${reason}` : ''}`;
    },
  });
}
