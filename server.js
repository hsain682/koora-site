const express = require('express');
const path = require('path');
const TelegramBot = require('node-telegram-bot-api');
const app = express();
const bot = new TelegramBot(process.env.BOT_TOKEN, {polling: false});
const CHANNEL = '@Husseinv5';
app.use(express.static(__dirname));
app.get('/api/members', async (req,res)=>{
  try{
    const count = await bot.getChatMemberCount(CHANNEL);
    res.json({count});
  }catch(e){ res.json({count: null}); }
});
app.get('/', (req,res)=> res.sendFile(path.join(__dirname,'index.html')));
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Running on '+PORT));
