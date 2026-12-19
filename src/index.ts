import {App } from "@slack/bolt";

// Library that allows you to use .env files
import {config} from "dotenv";

config(); // Function that imports environment variables from .env file

const app = new App({token: process.env.SLACK_BOT_TOKEN!, signingSecret: process.env.SLACK_SIGNING_SECRET!});

// app.start() starts the slack bot, the remaining part is a variable that holds the network port on the computer
(async () => {
    app.event("member_joined_channel", async ({event, say}) => {
        if(event.channel === process.env.CHANNEL_ID){
            await say(`Welcome to Tir Chonaill, <@${event.user}>!`);
        }
    });

    app.command('/learn', async ({ command, ack, respond }) => {
        await ack();

        await respond(`You want to learn more about Tir Chonaill, sweetie? :D \n Look at the Mabinogi Wiki! (Warning, this leads to an external website): https://wiki.mabinogiworld.com/view/Tir_Chonaill`);
    });

    app.message('Layshamonu is the best Milletian', async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`<@${message.user}> hunny, you found the secret message! Layshamonu IS the best Milletian!`);
    }
    });
    await app.start(process.env.PORT || 3000);

    // Logs the fact that the bot is running into the terminal
    app.logger.info("Ms. Valentine is up!");
})();
