import Chat from "../model/chatSchema.js"
import Message from "../model/messageSchema.js"


// getMessage, sendMessage

export const getMessage = async (req, res) => {
    try {

        const { chatId } = req.params;

        // verify that this chatId belongs to this user or not

        const chat = await Chat.findOne({
            _id: chatId,
            userId: req.user._id
        })

        if (!chat) {
            return res.status(404).json({
                message: "Chat not found"
            })
        }

        const message = await Message.find({
            chatId: chatId
        }).sort({ createdAt: 1 });  // sort in ascending order => jo pehle create huwa wo aaye

        res.status(200).json({
            message: "Your all message are here",
            msg: message
        })

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const sendMessage = async (req, res) => {
    try {

        const { chatId } = req.params;
        const { content } = req.body;

        if (!content || content.trim() === "") {
            return res.status(400).json({
                message: "You didn't send any message"
            })
        }


        const chat = await Chat.findOne({
            _id: chatId,
            userId: req.user._id
        })

        const userMessage = await Message.create({
            userId: req.user._id,
            chatId: chatId,
            role: "user",
            content: content,
        })

        const dummyReply = "Hello from reply"

        const assistantMessage = await Message.create({
            userId: req.user._id,
            chatId: chatId,
            role: "assistant",
            content: dummyReply,
        });

        res.status(201).json({
            message: dummyReply
        })

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}
