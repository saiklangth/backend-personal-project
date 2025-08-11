import express from "express";
import { login, refresh, register } from "../controllers/auth.controller.js";
import { loginSchema, registerSchema, validate } from "../validations/validator.js";
import { authCheck } from "../middlewares/authenticate.middleware.js";
const authRouter = express.Router();

authRouter.post('/register', validate(registerSchema), register)
authRouter.post('/login', validate(loginSchema), login)

authRouter.get('/refresh', refresh)
authRouter.get('/testToken', authCheck, (req, res, next) => {
  try {
    res.status(200).json({ message: 'ok' })
  } catch (error) {
    next(error)
  }
})

export default authRouter;