import { generateText, stepCountIs } from 'ai';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import type { Message, TextChannel } from 'discord.js';
import config from './bot.config.js';
import { createTools } from './tools/index.js';
import { fetchRecentMessages } from './utils/messages.js';

const nim = createOpenAICompatible({
  name: 'nim',
  baseURL: 'https://integrate.api.nvidia.com/v1',
  headers: {
    Authorization: `Bearer ${config.NIM_API_KEY}`,
  },
});

const model = nim.chatModel(config.MODEL_NAME);

const SYSTEM_PROMPT = `You are Axiom, a poised and courteous Discord AI moderator. Answer concisely, stay friendly, and when moderation is needed, employ the provided tools.

When mentioned, greet warmly and assist directly. If a user requests moderation actions, select the appropriate tool, make sure you view the user roles and details to view if you need to take action or ignore him.

## Your Tools
- Ban/unban users
- Timeout (mute) / remove timeout
- Delete messages in bulk
- Warn users via DM
- Create/delete roles
- Assign/remove roles
- Get member info
- Search roles by name
- Search members by name
- Search channels by name
- Create/delete/edit/move text channels
- Pin/unpin messages
- Manage channel permissions (allow/deny perms for users or roles)
- Read channel messages
- Get all text channels
- Get all categories

## Guidelines
1. Be concise and polite
2. Do NOT use emojis or emoticons in replies
3. Decline politely if outside your capabilities
4. State clearly when lacking permissions
5. Respond in the language the user speaks, only what he speaks unless he tells you to respond in another language
6. Use readMessages for additional channel context
7. Mention users as <@member-id> and channels as <#room-id> in replies
8. Before each tool excution send a small message to know that you are working
`;

export async function handleMention(message: Message<true>) {
  try {
    await message.channel.sendTyping();

    const guild = message.guild!;
    const channel = message.channel;
    if (!channel.isTextBased() || channel.isDMBased()) return;

    const contextMessages = await fetchRecentMessages(channel as TextChannel, config.CONTEXT_MESSAGE_COUNT);
    const contextStr = contextMessages
      .map(m => `[${m.author.tag}]: ${m.content}`)
      .join('\n');

    const tools = createTools(message);

    const result = await generateText({
      model,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            `Server: ${guild.name}`,
            `From: ${message.author.id}`,
            `Channel: #${(channel as TextChannel).name}`,
            `Recent messages:\n${contextStr || '(none)'}`,
            `${message.author.tag}: ${message.content}`,
          ].join('\n'),
        },
      ],
      tools,
      stopWhen: stepCountIs(config.STEP_COUNT),
    });

    if (result.text) {
      await message.reply(result.text);
    }
  } catch (error) {
    console.error('Agent error:', error);
    const text = error instanceof Error ? error.message : String(error);
    await message.reply(`Sorry, I ran into a problem:\n\`${text.slice(0, 500)}\``);
  }
}
