import express from "express"
import morgan from "morgan";
import connectDb from "./config/database.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";

const app = express()



connectDb();
app.use(express.json())
app.use(morgan("dev"))
app.use(cookieParser())


app.use('/api/auth', authRouter)


export default app;