const express = require('express');
const { GoogleGenAI } = require('@google/genai');
const { getJson } = require('serpapi');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const port = 3000;

const outputNumber = 3;

app.use(cors());
app.use(express.json());

const googleGenAi = new GoogleGenAI("AIzaSyCyre1avFrowzZD9ATey96EWFVH1RF8Nkg");

async function googleOutput(summary) {

    const prePrompt = "You are provided with a summary of a product. You have to analyze it and paraphrase the technical terms into human readable feature of the product in a simplified way using at max 50 words. Suggest the user whom should or shouldn't buy the product( for example, buy this laptop if you are into gaming or buy this if you want long battery life, should be in paragraph and MUST be 15 - 20 words not more than that, more like advice, this section MUST be seperated from the word 'breakpoint' between them) . Your response shouldn't be too long.  Summary: ";

    const response = await googleGenAi.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `${prePrompt} ${summary}`,
    });
    console.log(response.text);
    return response.text;
}

async function serpapiExtraction(prompt) {
    try {

        let data = await new Promise((resolve, reject) => {
            getJson({
                engine: "google_shopping_light",
                q: prompt,
                gl: "in",
                api_key: "ab8afed095b065a06331c6653a6f981127cd2f53e1bcfaacad8a87057cfc7c12"
            }, (json) => {
                if (!json) reject("Serpapi failed");
                else resolve(json);
            });
        })

        if (!data.shopping_results) console.log("No Shopping data");
        else {
            const rawDataArray = data.shopping_results.slice(0, outputNumber);
            console.log("serpapi done");
            // rawDataArray.forEach((element) => console.log(element));
            return rawDataArray;
        }


    }
    catch (error) {
        console.error(error);
    }
}

async function fireCrawlScrap(product_URL) {

    const url = 'https://api.firecrawl.dev/v2/scrape';
    const options = {
        method: 'POST',
        headers: {
            Authorization: 'Bearer fc-262d026478eb4bfbbc155b2a91fbf0da',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            "url": `${product_URL}`,
            "onlyMainContent": false,
            "maxAge": 172800000,
            "parsers": [
                "pdf"
            ],
            "formats": [
                "summary"
            ]
        })
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();

        const summary = data.data.summary;
        console.log("firecrawl done")
        return summary;

    } catch (error) {
        console.error(error);
    }
}

app.post('/api/generate', async (req, res) => {

    const prompt = req.body.prompt;

    rawDataArray = await serpapiExtraction(prompt);
    const outputs = [];

    for(let i = 0; i < rawDataArray.length; i++) {

        const link = rawDataArray[i].product_link;

        const summary = await fireCrawlScrap(link);
        const goutput = await googleOutput(summary);
        
        
        const [before, after] = goutput.split('breakpoint');


        outputs.push({
            title: rawDataArray[i].title,
            image_link: rawDataArray[i].thumbnail,
            summary: before,
            usecase: after,
            price: rawDataArray[i].price,
            rating: rawDataArray[i].rating,
            source: rawDataArray[i].source
        });
  
    }

    res.json(outputs);

});

app.listen(port, () => {
    console.log(`Server is live at: ${port}`);
});