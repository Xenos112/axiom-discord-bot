import { tool } from 'ai';
import { z } from 'zod';
import type { Message } from 'discord.js';

export function createDeleteMessagesTool(message: Message<true>) {
  const guild = message.guild!;
  return tool({
    description: 'Delete recent messages from a channel (max 100). Requires Manage Messages permission. Cannot delete messages older than 14 days.',
    inputSchema: z.object({
      count: z.number().min(1).max(100).describe('Number of messages to delete (1-100)'),
      channelId: z.string().optional().describe('Channel ID to delete from (defaults to current channel)'),
    }),
    execute: async ({ count, channelId }) => {
      const channel = channelId
        ? (guild.channels.cache.get(channelId) ?? await guild.channels.fetch(channelId))
        : message.channel;
      if (!channel?.isTextBased()) throw new Error('Channel is not a text channel');
      const deleted = await channel.bulkDelete(count, true);
      return `Deleted ${deleted.size} message(s)`;
    },
  });
}
