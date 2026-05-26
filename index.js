const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const BOT_TOKEN = 8567005813:AAFarkCmceCRCBhbSmW1oiBQaPk52QGpm_w;
const CHAT_ID = 5930993559;

app.post("/roblox", async (req, res) => {

    const username = req.body.username;

    await axios.post(
        `https://api.telegram.org/bot${8567005813:AAFarkCmceCRCBhbSmW1oiBQaPk52QGpm_w}/sendMessage`,
        {
            chat_id: CHAT_ID,
            text: `💸 ${username} bought SKIP`
        }
    );

    res.send("ok");
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Running");
});
