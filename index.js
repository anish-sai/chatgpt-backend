import express from "express"
import connectDB from "./config/database.js"
import dotenv from "dotenv"
import userRouter from "./routes/userRouter.js"
import chatRouter from "./routes/chatRouter.js"
import messageRouter from "./routes/messageRouter.js"
import chatRouter from "./routes/chatRouter.js"

dotenv.config()



const app = express()
app.use(express.json())


app.use("/user", userRouter)
app.use("/msg", messageRouter)
app.use("/chat", chatRouter);



const startServer = async () => {
    try {
        await connectDB()

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`)
        })
    }
    catch (err) {
        console.log(err)
    }

}

startServer()