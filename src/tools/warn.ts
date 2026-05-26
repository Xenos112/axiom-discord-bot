import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createWarnTool(guild: Guild) {
  return tool({
    description: 'Send a warning message to a user via DM.',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID to warn'),
      reason: z.string().describe('The reason for the warning'),
    }),
    execute: async ({ userId, reason }) => {
      const member = await guild.members.fetch(userId);
      await member.send(`**Warning from ${guild.name}**\nReason: ${reason}\n\nPlease follow the server rules to avoid further action.`);
      return `Warned <@${userId}> via DM | Reason: ${reason}`;
    },
  });
}
