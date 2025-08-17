import express from 'express'
import cors from 'cors'
const app = express()
const port = 3000

import { convertToModelMessages, streamText } from 'ai';
import { google } from "@ai-sdk/google"
import * as dotenv from 'dotenv'

dotenv.config()

app.use(cors('*'))
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.post('/text', async (req, res) => {
    const { messages } = req.body;
    const result = streamText({
        model: google("models/gemini-2.0-flash-exp"),
        role: 'You are a helpful assistant',
        messages: convertToModelMessages(messages)
    });

    return result.pipeUIMessageStreamToResponse(res)
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
