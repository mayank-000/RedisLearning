import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

const BANNER_KEY = "app:banner";

app.post("/banner", async(req, res) => {
    await redis.set(BANNER_KEY, req.body.message || "Welcome to Redislearning");
    return res.json({ success: true });
})

app.get("/banner", async(req, res) => {
    const message = await redis.get(BANNER_KEY);
    return res.json({ message });
});

app.delete("/banner", async(req, res) => {
    await redis.del(BANNER_KEY);
    return res.json({ success: true })
});

app.get("/banner/exist", async(req, res) => {
    const exists = await redis.exists(BANNER_KEY);
    return res.json({ exists: Boolean(exists) });
});

app.get('/redis', async(req, res) => {
    const reply = await redis.ping();
    return res.json({ redis: `redis replied with ${reply}` });
});

app.listen(3000, () => {
    console.log(`App is up and running at port: 3000`)
})