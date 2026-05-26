import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createRemoveTimeoutTool(guild: Guild) {
  return tool({
    description: 'Remove a timeout (unmute) from a user. Requires Moderate Members permission.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID to remove timeout from'),
      reason: z.string().optional().describe('Reason for removing the timeout'),
    }),
    execute: async ({ userId, reason }) => {
      const member = await guild.members.fetch(userId);
      await member.timeout(null, reason);
      return `Removed timeout for <@${userId}>${reason ? ` | Reason: ${reason}` : ''}`;
    },
  });
}
