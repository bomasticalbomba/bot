const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const app = express();

let whitelist = ["bandaer1234"];

app.use(express.json());

app.get('/whitelist', (req, res) => {
    res.json(whitelist);
});

app.listen(3000);

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.on('messageCreate', (message) => {
    if (message.author.bot) return;

    if (message.content.startsWith('/adduser ')) {
        const name = message.content.split(' ')[1];
        if (!whitelist.includes(name)) {
            whitelist.push(name);
            message.reply(`✅ Added **${name}** to whitelist!`);
        } else {
            message.reply(`⚠️ **${name}** is already whitelisted!`);
        }
    }

    if (message.content.startsWith('/removeuser ')) {
        const name = message.content.split(' ')[1];
        whitelist = whitelist.filter(n => n !== name);
        message.reply(`❌ Removed **${name}** from whitelist!`);
    }

    if (message.content === '/listusers') {
        message.reply(`📋 Whitelist:\n${whitelist.join('\n')}`);
    }
});

client.login(process.env.TOKEN);
