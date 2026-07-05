const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("Public")); // Your folder is named Public

app.post("/translate", async (req, res) => {

    const { text, source, target } = req.body;

    try {

        const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

        const response = await axios.get(url);

        res.json({
            translatedText: response.data.responseData.translatedText
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            translatedText: "Translation Failed"
        });

    }

});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});