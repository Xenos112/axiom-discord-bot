import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createEditChannelTool(guild: Guild) {
  return tool({
    description: 'Update a text channel\'s name, topic, or category. Requires Manage Channels permission.',
    inputSchema: z.object({
      channelId: z.string().describe('The ID of the channel to update'),
      name: z.string().optional().describe('New name for the channel'),
      topic: z.string().optional().describe('New topic/description'),
      categoryId: z.string().optional().nullable().describe('New category ID, or null to remove from category'),
      reason: z.string().optional().describe('Reason for updating the channel'),
    }),
    execute: async ({ channelId, name, topic, categoryId, reason }) => {
      const channel = guild.channels.cache.get(channelId as string);
      if (!channel) throw new Error('Channel not found.');

      const edits: Record<string, unknown> = { reason: reason ?? undefined };
      if (name) edits.name = name;
      if (topic !== undefined) edits.topic = topic;
      if (categoryId !== undefined) edits.parent = categoryId;

      await channel.edit(edits);
      return `✅ Updated channel <#${channelId}>${name ? ` → ${name}` : ''}`;
    },
  });
}
