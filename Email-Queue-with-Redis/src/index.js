import express, { json } from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

const QUEUE_KEY = 'queue:emails';

app.post('/emails', async(req, res) => {
    const job = {
        to : req.body.to,
        subject : req.body.subject || 'No Content',
        body: req.body.body || "No Content",
        createdAt: new Date() .toISOString()
    }
    await redis.lpush(QUEUE_KEY, JSON.stringify(job));
    return res.json({ queued: true, job });
});

app.get('/emails/process-one', async(req, res) => {
    const rawJob = await redis.rpop(QUEUE_KEY);
    
    return res.json({ job : rawJob ? JSON.parse(rawJob) : "No jobs inside the queue"});
});

app.listen(3000, () => {
    return(console.log("Server is running on port: 3000"));
});