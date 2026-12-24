import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    appToken: process.env.SLACK_APP_TOKEN!,
    socketMode: true,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say, logger }) => {
    logger.info("Someone joined event received! 🫪");
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to the channel! 🫩 Ram-sama is here ready to served you anytime, <@${event.user}>! Try out /ramhelp to see what I can do for you! 🫶 Arigatou gozaimasu~ ❤️`);
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();

// This will match any message that contains XD
app.message('XD', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Lol 😏, you're hilarious 🫩, <@${message.user}>`);
  }
});

// This will match any message that contains Service pls
app.message('Service pls', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Hello, <@${message.user}>, what kind of service do you need? Try out /ramhelp to check out what I'm capable off. 😘`);
  }
});

// This will match any message that contains Gugugaga
app.message('Gugugaga', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`How childish, <@${message.user}> 🤮🤮. I seriously doubt your intelligence, pervert 🫩.`);
  }
});

// This will match any message that contains Ram-sama
app.message('Ram-sama', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Hello, <@${message.user}>, what do you need me for, bakayarou~ 😑 `);
  }
});

app.message(/^(sup|hello|hi|Sup|Hello|Hi|Whatsup|whatsup).*/, async ({ context, say, message }) => {
  // RegExp matches are inside of context.matches
  const greeting = context.matches[0];
  if ("bot_id" in message) return;

  await say(`${greeting}, how are you, moron 😎.`)
});

app.command("/your-command", async ({ ack, respond }) => {
  await ack();
  await respond("It works!");
});

// The echo command simply echoes on command
app.command('/echo', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`${command.text}`);
});

// The ram command simply echoes on command
app.command('/ram', async ({ command, ack, respond }) => {
    const text = command.text.trim().toLowerCase();
  // Acknowledge command request
  await ack();
    if (text === 'ping')
        await respond({
      response_type: 'in_channel',
      text: `BOM! 💣🤣🤣`,
    });
    else if (text === 'punch')
        await respond({
      response_type: 'in_channel',
      text: `How dare you, <@${command.user_id}>. It seems I have no choice but to murder you this instance, kid. 🤬`,
    }); 
    else if (text === 'hug')
        await respond({
      response_type: 'in_channel',
      text: `I guess it's fine for now but there won't be a next time~ 😏, <@${command.user_id}>.`,
    });
    else if (text === 'kiss')
        await respond({
      response_type: 'in_channel',
      text: `You bastard! Don't kiss me for no reason, I'm just a bot to comfort you, <@${command.user_id}> (I guess so bruh 😑)!`,
    }); 
    else if (text === 'kabedon')
        await respond({
      response_type: 'in_channel',
      text: `STOP IT! 🤮 <@${command.user_id}> is embarrassing me~ 🫶`,
    });  
    else if (text === 'i love you')
        await respond({
      response_type: 'in_channel',
      text: `<@${command.user_id}> , Aishiteru~ ❤️😘`,
    });  
    else {
        await respond({
      response_type: 'in_channel',
      text: `Yo bud, try out /ramhelp to see what I can do for you! 🫶`,
    });  
    }
});

app.command('/ramhelp', async ({ command, ack, respond }) => {
    const text = command.text.trim().toLowerCase();
  // Acknowledge command request
    await ack();
        if (command.text === '') {
            await respond('Hello 🫪, how may I assist you today? Try /ram ping, /ram punch, /ram hug, /ram kiss, /ram kabedon, /ramchristmas, /ram i love you, /ramhalloween, /ramtree, /ramchristmastree, /subaru with ram-sama! 🫶');
        } else {
            await respond('Error 💀 Just type /ramhelp with nothing after it');
        }
});

app.command('/subaru', async ({ command, ack, respond }) => {
    const text = command.text.trim().toLowerCase();
  // Acknowledge command request
    await ack();
        if (command.text === '') {
            await respond('Subaru: "I have no strength, but I want it all. I have no knowledge, but all I do is dream. Theres nothing I can do, but I struggle in vain"');
        } else {
            await respond('Error 💀 Just type /ramhelp with nothing after it');
        }
});

app.command('/ramchristmas', async ({ command, ack, respond }) => {
  await ack();
  const text = command.text.trim().toLowerCase();
  if (text === '') {
    await respond({
      response_type: 'in_channel',
      text: `Hi, everyone~ 😘😘 Merry Christmas! 🎄🎄🎄 I wished everyone have a wonderful time with your loved ones! 🫶 Love, <@${command.user_id}> 🎅🎅🎅`,
    });
  } else {
        await respond('Error 💀 Just type /ramchristmas with nothing after it.');
  }
});

app.command('/ramhalloween', async ({ command, ack, respond }) => {
  await ack();
  const text = command.text.trim().toLowerCase();
  if (text === '') {
    await respond({
      response_type: 'in_channel',
      text: `Hi, everyone~ 😘😘 Happy Halloween! 🥶😱👹👻 🫶 Love, <@${command.user_id}> 🎅🎅🎅`,
    });
  } else {
        await respond('Error 💀 Just type /ramhalloween with nothing after it.');
  }
});

app.command('/ramchristmastree', async ({ command, ack, respond }) => {
  await ack();
  const text = command.text.trim().toLowerCase();
  if (text === '') {
    await respond({
      response_type: 'in_channel',
      text: `Hi, everyone~ 😘😘 Merry Christmas! 🎄🎄🎄 Check out this website that I made which lets everyone hang Christmas Gift Ornament on the tree! URL: https://panadoactive.github.io/Christmas-Tree/ 🫶 Love, <@${command.user_id}> 🎅🎅🎅`,
    });
  } else {
        await respond('Error 💀 Just type /ramchristmastree with nothing after it.');
  }
});

app.command('/ramtree', async ({ command, ack, respond }) => {
  await ack();
  const message = command.text.trim();

  if (message === '') {
    await respond({
        response_type: 'in_channel',
        text: 'Merry Christmas! 🎄 Hang a message on my tree with /ramtree your message. Love, <@${command.user_id}> 🎅',
    });
    return;
  }

 const gift = {
  name: command.user_name,  // the Slack username: command.user_name
  message: message,  // what they typed
  picture: "gift1.png",  // "gift1.png", "gift2.png" or "gift3.png"
  x: 30 + Math.random() * 40,  // left to right, in %
  y: 35 + Math.random() * 45,  // top to bottom, in %
 };

 const res = await fetch(
  "https://christmas-tree-2ba0f-default-rtdb.asia-southeast1.firebasedatabase.app/gifts.json",
  { method: "POST", body: JSON.stringify(gift) }
 );

 await respond(res.ok ? "Your gift is on the tree! 🎄" : "Couldn't hang your gift 😏")
});
