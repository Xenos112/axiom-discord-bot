import { tool } from 'ai';
import { z } from 'zod';
import type { Message } from 'discord.js';

export function createReadMessagesTool(message: Message<true>) {
  const guild = message.guild!;
  return tool({
    description: 'Read recent messages from a channel to get more context.',
    inputSchema: z.object({
      channelId: z.string().optional().describe('Channel ID to read from (defaults to current channel)'),
      count: z.number().min(1).max(50).optional().describe('Number of messages to read (default 10)'),
    }),
    execute: async ({ channelId, count = 10 }) => {
      const channel = channelId
        ? (guild.channels.cache.get(channelId) ?? await guild.channels.fetch(channelId))
        : message.channel;
      if (!channel?.isTextBased()) throw new Error('Channel is not a text channel');
      const messages = await channel.messages.fetch({ limit: count });
      return [...messages.values()].reverse().map(m =>
        `[${m.author.tag}]: ${m.content}`
      ).join('\n') || 'No messages found.';
    },
  });
}
