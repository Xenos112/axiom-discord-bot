import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createTimeoutTool(guild: Guild) {
  return tool({
    description: 'Timeout (mute) a user for a duration in minutes (max 40320 = 28 days). Requires Moderate Members permission.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID to timeout'),
      durationMinutes: z.number().min(1).max(40320).describe('Duration in minutes (1-40320)'),
      reason: z.string().optional().describe('Reason for the timeout'),
    }),
    execute: async ({ userId, durationMinutes, reason }) => {
      const member = await guild.members.fetch(userId);
      await member.timeout(durationMinutes * 60 * 1000, reason);
      return `Timed out <@${userId}> for ${durationMinutes} minute(s)${reason ? ` | Reason: ${reason}` : ''}`;
    },
  });
}
