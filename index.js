require('dotenv').config();
const { Bot } = require('grammy');

if (!process.env.BOT_TOKEN) throw new Error('ضع BOT_TOKEN في ملف .env');
const MAX_TEXT_LENGTH = 300;
const bot = new Bot(process.env.BOT_TOKEN);

bot.command('start', (ctx) =>
  ctx.reply('أهلاً! اكتب /qr متبوعاً بالنص أو الرابط، وأرجع لك صورة QR.\nمثال: /qr https://example.com'),
);

bot.command('qr', async (ctx) => {
  const text = (ctx.match ?? '').trim();
  if (!text) return ctx.reply('اكتب النص بعد الأمر، مثال: /qr https://example.com');
  if (text.length > MAX_TEXT_LENGTH) return ctx.reply(`النص طويل، الحد ${MAX_TEXT_LENGTH} حرف.`);
  return ctx.replyWithPhoto(
    `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(text)}`,
    { caption: 'QR للنص اللي أرسلته' },
  );
});

bot.catch((err) => console.error('Bot error:', err.error));
bot.start();
