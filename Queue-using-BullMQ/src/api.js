import { emailQueue } from "./queue.js";

const welcomeEmail = async (req, res) => {
    // handle welcome email request
    const job = await emailQueue.add("Welcome-email",
        {
            to: req.body.to,
            name: req.body.name || "Learner",
        },
        {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 1000,
            },
        }
    );
    return res.json({ message: "Welcome email job added to the Queue!", jobId: job.id })
};

export default welcomeEmail;