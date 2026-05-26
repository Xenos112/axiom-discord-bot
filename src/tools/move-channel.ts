import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createMoveChannelTool(guild: Guild) {
  return tool({
    description: 'Move a channel to a different position in the list or to a different category. Requires Manage Channels permission.',
    inputSchema: z.object({
      channelId: z.string().describe('The ID of the channel to move'),
      position: z.number().min(0).optional().describe('New position in the channel list (0 = top)'),
      categoryId: z.string().optional().nullable().describe('Category ID to move under, or null to remove from category'),
      reason: z.string().optional().describe('Reason for moving the channel'),
    }),
    execute: async ({ channelId, position, categoryId, reason }) => {
      const channel = guild.channels.cache.get(channelId as string);
      if (!channel) throw new Error('Channel not found.');

      const edits: Record<string, unknown> = { reason: reason ?? undefined };
      if (position !== undefined) edits.position = position;
      if (categoryId !== undefined) edits.parent = categoryId;

      await channel.edit(edits);
      return `✅ Moved <#${channelId}>${position !== undefined ? ` to position ${position}` : ''}${categoryId !== undefined ? (categoryId ? ` under category ${categoryId}` : ' out of category') : ''}`;
    },
  });
}
