import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createUnpinMessageTool(guild: Guild) {
  return tool({
    description: 'Unpin a message in a channel by channel ID and message ID. Requires Manage Messages permission.',
    inputSchema: z.object({
      channelId: z.string().describe('The ID of the channel containing the message'),
      messageId: z.string().describe('The ID of the message to unpin'),
      reason: z.string().optional().describe('Reason for unpinning the message'),
    }),
    execute: async ({ channelId, messageId, reason }) => {
      const channel = guild.channels.cache.get(channelId as string);
      if (!channel?.isTextBased()) throw new Error('Channel not found or not a text channel.');
      const message = await channel.messages.fetch(messageId as string);
      await message.unpin(reason as string | undefined);
      return `✅ Unpinned message ${messageId} in <#${channelId}>`;
    },
  });
}
