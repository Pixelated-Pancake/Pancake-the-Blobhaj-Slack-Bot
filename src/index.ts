import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    try {

        app.event('member_joined_channel', async ({ event, say}) => {
            if (event.channel === process.env.CHANNEL_ID) {
                await say(`HIII <@${event.user}>! Welcome to Pancake's Blahaj Land :blobhaj_party:`)
            }
        })

        app.message('Blahaj', async ({ message, say }) => {
        // Handle only newly posted messages here
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`<@${message.user}> HI! How can I help?`);
        }
        });

        app.message('I hate sharks', async ({ message, say }) => {
        // Handle only newly posted messages here
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Yo uh @/Fire Department, please ban <@${message.user}>. NOW. :rage:`);
        }
        });

        app.command('/blahajsay', async ({ command, ack, respond }) => {
        // Acknowledge command request
        await ack();

        await respond(`${command.text}`);
        });

        const port = Number(process.env.PORT) || 3000;

        await app.start(port);

        console.log(`BlahajBot is running on port ${port}!`);
    } catch (error) {
        console.error("Failed to start BlahajBot:", error);
    }
})();