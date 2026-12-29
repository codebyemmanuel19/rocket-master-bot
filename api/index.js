const { Bot, InlineKeyboard, webhookCallback } = require('grammy');

const bot = new Bot(process.env.BOT_TOKEN);
const OWNER = (process.env.OWNER_USERNAME || '').replace('@', '');
const NAME = 'Freelancer Jobs';

const WELCOME =
  'Welcome to ' + NAME + '!\n\n' +
  '90 FREELANCERS NEEDED FOR THE FOLLOWING PROJECTS \uD83D\uDCBB\n\nWe are looking for freelancers interested in:\n\n\u2022 Typing\n\u2022 Writing\n\u2022 Translation\n\u2022 Data Entry\n\nInterested? Click \u201CStart\u201D to send me a direct message for project and application details.';

async function sendWelcome(ctx) {
  const kb = new InlineKeyboard().url('Start', 'https://t.me/' + OWNER);
  await ctx.reply(WELCOME, { reply_markup: kb });
}

bot.command('start', sendWelcome);
bot.on('message', sendWelcome);

bot.catch((err) => console.error('Bot error:', err.message));

module.exports = webhookCallback(bot, 'https');