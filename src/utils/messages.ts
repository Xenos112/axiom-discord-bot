import type { TextChannel, Message } from 'discord.js';

export async function fetchRecentMessages(
  channel: TextChannel,
  limit: number,
): Promise<Message<true>[]> {
  const messages = await channel.messages.fetch({ limit });
  return [...messages.values()].reverse();
}
