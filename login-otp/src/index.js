import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

function otpKey(phone) {
    return `otp:${phone}`;
}

app.post('/otp', async(req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random()*900000).toString();

    await redis.set(otpKey(phone), otp, 'EX', 30); // OTP valid for 30 sec
    return res.json({ message: 'OTP sent', otp });
});

app.post('/otp/verify', async(req, res) => {
    const { userOtp, phone } = req.body;
    
    const redisOtp = await redis.get(otpKey(phone));

    if(userOtp === redisOtp) {
        await redis.del(otpKey(phone));
        return res.json({ message: "OTP verified successfully", status: true});
    } else {
        return res.json({ message: "Invalid OTP", status: false})
    }
});

app.get('/otp/:phone/ttl', async(req, res) => {
    try {
        const phone = req.params.phone;
        const ttl = await redis.ttl(otpKey(phone));
        return res.json({ ttl });
    } catch(err) {
        return res.status(500).json({ error: err.message });
    }
})

app.get('/redis', async(req, res) => {
    const reply = await redis.ping();
    return res.json({ redis: `redis replied with ${reply}` });
});

app.listen(3000, () => {
    console.log(`App is up and running at port: 3000`)
})