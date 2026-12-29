require('dotenv').config();
const { Bot, InlineKeyboard } = require('grammy');

const bot = new Bot(process.env.BOT_TOKEN);
const OWNER = (process.env.OWNER_USERNAME || '').replace('@', '');
const NAME = 'Rocket Master';

const WELCOME =
  'Welcome to ' + NAME + '!\n\n' +
  'Tap the button below to message me directly on Telegram.';

async function sendWelcome(ctx) {
  const kb = new InlineKeyboard().url('Message me', 'https://t.me/' + OWNER);
  await ctx.reply(WELCOME, { reply_markup: kb });
}

bot.command('start', sendWelcome);
bot.on('message', sendWelcome);

bot.catch((err) => console.error('Bot error:', err.message));
bot.start();
console.log(NAME + ' bot is running...');