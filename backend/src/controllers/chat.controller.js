import { generateResponse } from "../services/ai.service.js";
import chatModel from "../models/chat.model.js";
import messageModel from "../models/message.model.js";

export async function sendMessage(req, res) {
    try {

        const { message } = req.body;


        const { result, title } = await generateResponse(message);


        // Create chat
        const chat = await chatModel.create({
            user: req.user._id,
            title
        });


        // Save user message
        await messageModel.create({
            chat: chat._id,
            content: message,
            role: "user"
        });


        // Save AI message
        const aiMessage = await messageModel.create({
            chat: chat._id,
            content: result,
            role: "ai"
        });

        res.json({
            title,
            aiMessage:aiMessage.content
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
}



export async function getChats(req, res) {
    const user = req.user

    const chats = await chatModel.find({ user: user.id })

    res.status(200).json({
        message: "Chats retrieved successfully",
        chats
    })
}



export async function getMessages(req, res) {
    const { chatId } = req.params;

    const chat = await chatModel.findOne({
        _id: chatId,
        user: req.user.id
    })

    if (!chat) {
        return res.status(404).json({
            message: "Chat not found"
        })
    }

    const messages = await messageModel.find({
        chat: chatId
    })

    res.status(200).json({
        message: "Messages retrieved successfully",
        messages
    })
}



export async function deleteChat(req, res) {

    const { chatId } = req.params;

    const chat = await chatModel.findOneAndDelete({
        _id: chatId,
        user: req.user.id
    })

    await messageModel.deleteMany({
        chat: chatId
    })

    if (!chat) {
        return res.status(404).json({
            message: "Chat not found"
        })
    }

    res.status(200).json({
        message: "Chat deleted successfully"
    })
}