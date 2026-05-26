import 'dotenv/config';

const config = {
  DISCORD_TOKEN: process.env.DISCORD_BOT_TOKEN ?? '',
  NIM_API_KEY: process.env.NIM_API_KEY ?? '',
  MODEL_NAME: 'openai/gpt-oss-120b',
  CONTEXT_MESSAGE_COUNT: 10,
  STEP_COUNT: 30
};

export default config;
