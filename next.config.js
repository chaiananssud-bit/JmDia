module.exports = {
    reactStrictMode: true,
    env: {
        TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
        TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
    },
    images: {
        domains: ['example.com'], // Replace with your allowed image domains
    },
};