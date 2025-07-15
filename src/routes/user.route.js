import express from "express";
import { getMe, getUserId, listUser, removeUser, startTask, submitTask, updateProfileImage, updateUser } from "../controllers/user.controller.js";
import { adminCheck, authCheck } from "../middlewares/authenticate.middleware.js";
const userRouter = express.Router();

userRouter.get('/users', authCheck, adminCheck, listUser)
userRouter.get('/user/:id', authCheck, adminCheck, getUserId)
userRouter.patch('/user/:id', authCheck, adminCheck, updateUser)
userRouter.delete('/user/:id', authCheck, adminCheck, removeUser)
userRouter.patch('/users/:id/profile-image', authCheck, updateProfileImage)
userRouter.patch('/user/:taskId/start', authCheck, startTask)
userRouter.patch('/user/:taskId/submit', authCheck, submitTask)

userRouter.get('/getme', authCheck, getMe)

export default userRouter;