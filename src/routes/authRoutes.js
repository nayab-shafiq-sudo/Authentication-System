import { Router } from "express";
import { getMe, login, logout, logoutAll, refreshToken, register, verifyEmail } from "../controllers/authControllers.js";

const authRouter = Router()

authRouter.post('/register', register)
authRouter.post("/login", login)
authRouter.get("/get-me", getMe)
authRouter.get("/refresh-token", refreshToken)
authRouter.get("/logout", logout)
authRouter.get("/logout-all", logoutAll)
authRouter.get("/verify-email", verifyEmail)

export default authRouter;