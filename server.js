const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const path = require('path');
const app = express();

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL = '@Zdcsj2';

const bot = new TelegramBot(
BOT_TOKEN,
{ polling: false }
);

app.use(express.static(__dirname));

app.get('/api/members', async (req, res) => {
try {
const count = await bot.getChatMemberCount(CHANNEL);
res.json({ count: count });
} catch (error) {
res.status(500).json({ error: 'fail' });
}
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log('Server running');
});
