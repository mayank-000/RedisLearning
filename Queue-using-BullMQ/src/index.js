import express from "express";
import { welcomeEmail } from "./api.js"

const app = express();
app.use(express.json());

app.post("/welcome-email", welcomeEmail);

app.listen(3000, () => {
    console.log("App is running on port: 3000");
});