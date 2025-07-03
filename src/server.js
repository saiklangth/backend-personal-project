import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRouter from "./routes/auth.route.js";
import error from "./utils/error.js";

const app = express();
const PORT = 5000
app.use(express.json())
app.use(morgan('dev'))
app.use(cors())

app.use('/api/auth', authRouter)

app.use(error)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})