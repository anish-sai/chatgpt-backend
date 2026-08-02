import express from "express"
import { signup, login, logout, profile } from "../controllers/userController.js"
import authUserMiddleware from "../middlewares/authUserMiddleware.js"

const userRouter = express.Router()


userRouter.post("/signup", signup)

userRouter.post("/login", login)

userRouter.get("/logout", logout)

userRouter.get("/profile", authUserMiddleware, profile)

export default userRouter;