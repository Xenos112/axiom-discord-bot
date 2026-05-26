import { tool } from 'ai';
import { z } from 'zod';
import { ChannelType, type Guild } from 'discord.js';

export function createCreateChannelTool(guild: Guild) {
  return tool({
    description: 'Create a channel or category in the server. Supports text, voice, and category types. Requires Manage Channels permission.',
    inputSchema: z.object({
      name: z.string().describe('Name for the new channel/category (lowercase, no spaces)'),
      type: z.enum(['text', 'voice', 'category']).optional().describe('Type of channel to create (default: text)'),
      topic: z.string().optional().describe('Topic/description (text channels only)'),
      categoryId: z.string().optional().describe('ID of the category to place this channel under (text/voice only)'),
      reason: z.string().optional().describe('Reason for creating the channel'),
    }),
    execute: async ({ name, type = 'text', topic, categoryId, reason }) => {
      const channelType = (type === 'voice'
        ? ChannelType.GuildVoice
        : type === 'category'
          ? ChannelType.GuildCategory
          : ChannelType.GuildText) as typeof ChannelType.GuildText | typeof ChannelType.GuildVoice | typeof ChannelType.GuildCategory;

      const channel = await guild.channels.create({
        name: name as string,
        type: channelType,
        topic: type === 'text' ? (topic as string | undefined) : undefined,
        parent: type !== 'category' ? (categoryId as string | undefined) : undefined,
        reason: reason as string | undefined,
      });

      if (type === 'category') return `✅ Created category **${channel.name}**`;
      return `✅ Created ${type} channel <#${channel.id}>`;
    },
  });
}
