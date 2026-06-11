import Redis from "ioredis";

const subscriber = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Here the notifications is the channel name that is why same name 
// so that the redis server and the subscriber are on the same channel
subscriber.subscribe('notifications', (err) => {
    if (err) {
        console.log('Failed to subscribe: %s', err.message);
        return;
    }
    console.log('Subscribed Successfully!');
});

subscriber.on("message", (channel, message) => {
    // We can add multiples channels 
    if (channel === "notifications") {
        console.log("Received on", channel, ":", JSON.parse(message));
    }
    if (channel === "alerts") {}
    if (channel === "emails") {}
});