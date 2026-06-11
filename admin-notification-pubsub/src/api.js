import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/notification", async(req, res) => {
    try {
        const payload = {
            title: req.body.title || "Default Title",
            createdAt: new Date().toISOString(),
        }
        const receivers = await publisher.publish("notifications", JSON.stringify(payload));
    
        // Even though we only called .publish("notifications", payload), 
        // the "message" event on the subscriber always gives two parameters
        // the channel-> which channel fired this, and message-> actual payload
        return res.json({ message: `Notification sent to ${receivers} subscribers` });
    } catch (err) {
        console.log("Publish failed:", err);
        return res.status(500).json({ error: "Failed to send notification" });
    }
});

app.listen(3000, () => {
    console.log("API server is running on the port: 3000");
})