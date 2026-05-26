import { tool } from 'ai';
import { z } from 'zod';
import { ChannelType, type Guild } from 'discord.js';

export function createGetRoomsTool(guild: Guild) {
  return tool({
    description: 'Get a list of all text channels in the server. Returns channel name, ID, and topic.',
    inputSchema: z.object({}),
    execute: async () => {
      const channels = guild.channels.cache.filter(c =>
        c.type === ChannelType.GuildText ||
        c.type === ChannelType.GuildAnnouncement ||
        c.type === ChannelType.PublicThread ||
        c.type === ChannelType.PrivateThread ||
        c.type === ChannelType.AnnouncementThread,
      );

      if (channels.size === 0) return 'No text channels found in this server.';

      return channels.map(c =>
        `• **${c.name}** — <#${c.id}>${'topic' in c && c.topic ? ` | Topic: ${(c.topic as string).slice(0, 60)}` : ''}`
      ).join('\n');
    },
  });
}