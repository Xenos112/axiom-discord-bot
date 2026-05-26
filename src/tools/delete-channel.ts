import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createDeleteChannelTool(guild: Guild) {
  return tool({
    description: 'Delete a text channel by its ID. Requires Manage Channels permission.',
    inputSchema: z.object({
      channelId: z.string().describe('The ID of the channel to delete'),
      reason: z.string().optional().describe('Reason for deleting the channel'),
    }),
    execute: async ({ channelId, reason }) => {
      const channel = guild.channels.cache.get(channelId as string);
      if (!channel) throw new Error('Channel not found.');
      await channel.delete(reason as string | undefined);
      return `✅ Deleted channel "${channel.name}"`;
    },
  });
}
