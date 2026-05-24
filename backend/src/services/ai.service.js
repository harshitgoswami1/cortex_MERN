import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage,SystemMessage } from "@langchain/core/messages";
import { MistralAI } from "@langchain/mistralai"

const mistralModel = new MistralAI({
  apiKey: process.env.MISTRAL_API_KEY
});


const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash-lite-preview-09-2025",
    apiKey: process.env.GEMINI_API_KEY
})




export async function generateResponse(message) {

    const result = await mistralModel.invoke([
        new HumanMessage(message)
    ]);

    const title = await generateChatTitle(message);

    return{
    title,
    result
    };

}




async function generateChatTitle(message) {
    const response = await mistralModel.invoke([
        new SystemMessage(`You are an AI assistant responsible for generating concise chat titles.

            Your task is to create a short, clear, and relevant title based only on the user's first message in the conversation.

            Rules:
            - Keep the title under 8 words whenever possible.
            - Capture the main intent or topic of the user's message.
            - Do not use quotation marks.
            - Do not include unnecessary filler words.
            - Use title case formatting.
            - Do not add punctuation unless necessary.
            - Return only the title and nothing else.

            Examples:

            User: "How do I learn Node.js for backend development?"
            Title: Learning Node.js Backend Development

            User: "Fix this React useEffect infinite loop issue"
            Title: React useEffect Infinite Loop Fix

            User: "Suggest some high protein vegetarian meals"
            Title: High Protein Vegetarian Meals`
        ),
        new HumanMessage(`
            Generate a chat title based on the following first message${message}`
        )
    ])
    return response;
}
