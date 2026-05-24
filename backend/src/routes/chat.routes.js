import { authUser } from "../middlewares/auth.middleware.js";
import { sendMessage, getChats, getMessages, deleteChat } from "../controllers/chat.controller.js";
import { Router } from "express";


const chatRouter = Router();

chatRouter.post("/message", authUser, sendMessage)

chatRouter.get("/", authUser, getChats)

chatRouter.get("/:chatId/messages", authUser, getMessages)

chatRouter.delete("/delete/:chatId", authUser, deleteChat)

export default chatRouter;