import express from "express";
import { getUserId, listUser, removeUser, updateProfileImage, updateUser } from "../controllers/user.controller.js";
import { adminCheck, authCheck } from "../middlewares/authenticate.middleware.js";
const userRouter = express.Router();

userRouter.get('/users', authCheck, adminCheck, listUser)
userRouter.get('/user/:id', authCheck, adminCheck, getUserId)
userRouter.patch('/user/:id', authCheck, adminCheck, updateUser)
userRouter.delete('/user/:id', authCheck, adminCheck, removeUser)
userRouter.patch('/users/:id/profile-image', authCheck, updateProfileImage)
userRouter.patch('/user/:id/task', (req, res) => {
  res.send("Test submit task")
})

export default userRouter;