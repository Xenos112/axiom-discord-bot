import { tool } from 'ai';
import { z } from 'zod';
import { ChannelType, OverwriteType, type Guild, type TextChannel } from 'discord.js';

export function createManagePermissionsTool(guild: Guild) {
  return tool({
    description: 'Manage permission overwrites for a channel — allow or deny specific permissions for a user or role. Requires Manage Roles permission.',
    inputSchema: z.object({
      channelId: z.string().describe('The ID of the channel to manage permissions on'),
      targetType: z.enum(['user', 'role']).describe('Whether the target is a user or a role'),
      targetId: z.string().describe('The ID of the user or role'),
      allow: z.array(z.string()).optional().describe('Permission names to allow (e.g. "ViewChannel", "SendMessages", "ReadMessageHistory")'),
      deny: z.array(z.string()).optional().describe('Permission names to deny'),
      reason: z.string().optional().describe('Reason for changing permissions'),
    }),
    execute: async ({ channelId, targetType, targetId, allow, deny, reason }) => {
      const channel = guild.channels.cache.get(channelId as string);
      if (!channel || channel.type !== ChannelType.GuildText) throw new Error('Channel not found or not a text channel.');

      const overwrite: Record<string, boolean | null> = {};
      for (const p of allow ?? []) overwrite[p] = true;
      for (const p of deny ?? []) overwrite[p] = false;

      const target = targetType === 'user'
        ? await guild.members.fetch(targetId as string)
        : guild.roles.cache.get(targetId as string);

      if (!target) throw new Error(`${targetType} with ID ${targetId} not found.`);

      await channel.permissionOverwrites.edit(target.id, overwrite, {
        reason: reason as string | undefined,
        type: targetType === 'user' ? OverwriteType.Member : OverwriteType.Role,
      });

      const parts: string[] = [];
      if (allow?.length) parts.push(`allow: ${allow.join(', ')}`);
      if (deny?.length) parts.push(`deny: ${deny.join(', ')}`);
      return `✅ Updated permissions for ${targetType} <@${targetId}> in <#${channelId}> (${parts.join(' | ')})`;
    },
  });
}
