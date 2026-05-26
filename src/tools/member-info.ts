import { tool } from 'ai';
import { z } from 'zod';
import type { Guild } from 'discord.js';

export function createMemberInfoTool(guild: Guild) {
  return tool({
    description: 'Get detailed information about a server member (join date, roles, etc.).',
    inputSchema: z.object({
      userId: z.string().describe('The Discord user ID to get info about'),
    }),
    execute: async ({ userId }) => {
      const member = await guild.members.fetch(userId);
      const { user } = member
      return [
        `Member Info: ${user.tag}`,
        `ID: ${user.id}`,
        `UserName: ${user.username ?? 'None'}`,
        `Nickname: ${member.nickname ?? 'None'}`,
        `Tag: ${user.tag ?? 'None'}`,
        `Bot?: ${user.bot ?? 'None'}`,
        `avatar: ${user.avatarURL() ?? 'None'}`,
        `banner: ${user.bannerURL() ?? 'None'}`,
        `DM Channel: ${user.dmChannel ?? 'None'}`,
        `Permissions: ${member.permissions ?? 'None'}`,
        `Bannable: ${member.bannable.valueOf() ?? 'None'}`,
        `Manageable: ${member.manageable ?? 'None'}`,
        `Kickable: ${member.kickable ?? 'None'}`,
        `Roles: ${member.roles.cache.filter(r => r.id !== guild.id).map(r => r.name).join(', ') || 'None'}`,
        `Joined Server: ${member.joinedAt ?? 'Unknown'}`,
        `Account Created: ${user.createdAt ?? 'Unknown'}`,
      ].join('\n');
    },
  });
}
