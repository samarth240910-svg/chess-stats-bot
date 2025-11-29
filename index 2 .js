// Chess.com Stats Bot for Discord
// Uses environment variable for token (safe for GitHub)

const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const axios = require("axios");

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Use environment variable for token
const TOKEN = process.env.TOKEN;

client.on("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
    if (!message.content.startsWith("!chess")) return;

    const args = message.content.split(" ");
    const username = args[1];

    if (!username) {
        message.reply("❌ Please provide a Chess.com username! Example: `!chess hikaru`");
        return;
    }

    try {
        // Get profile
        const profileRes = await axios.get(`https://api.chess.com/pub/player/${username}`)
