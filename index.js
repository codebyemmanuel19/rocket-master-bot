require('dotenv').config();
const { Bot, InlineKeyboard } = require('grammy');

const bot = new Bot(process.env.BOT_TOKEN);
const OWNER = (process.env.OWNER_USERNAME || '').replace('@', '');
const NAME = 'Freelancer jobs';

const WELCOME =
  'Welcome to ' + NAME + '!\n\n' +
  '90 FREELANCERS NEEDED FOR THE FOLLOWING PROJECTS 💻\n\n' +
  'We’re looking for freelancers interested in:\n\n' +
  '• Typing\n' +
  '• Writing\n' +
  '• Translation\n' +
  '• Data Entry\n\n' +
  'Interested? Click “Start” to send me a direct message for project and application details.';

async function sendWelcome(ctx) {
  const kb = new InlineKeyboard().url('Start', 'https://t.me/' + OWNER);
  await ctx.reply(WELCOME, { reply_markup: kb });
}

bot.command('start', sendWelcome);
bot.on('message', sendWelcome);

bot.catch((err) => console.error('Bot error:', err.message));
bot.start();
console.log(NAME + ' bot is running...');