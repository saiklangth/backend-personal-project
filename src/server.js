import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRouter from "./routes/auth.route.js";
import error from "./utils/error.js";
import userRouter from "./routes/user.route.js";
import projectRouter from "./routes/project.route.js";
import taskRouter from "./routes/task.route.js";
import imageRouter from "./routes/image.route.js";
import notFound from "./utils/not-found.js";
import cookie from "cookie-parser";

const app = express();
const PORT = 5000
app.use(cookie())
app.use(express.json())
app.use(morgan('dev'))
app.use(cors({
  origin : 'http://localhost:5173',
  credentials: true
}))

app.use('/auth', authRouter)
app.use('/api', userRouter)
app.use('/api', projectRouter)
app.use('/api', taskRouter)
app.use('/api', imageRouter)

app.use(notFound)
app.use(error)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})