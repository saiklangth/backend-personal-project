import express from "express";
import { getUserId, listUser, removeUser, updateProfileImage, updateUser } from "../controllers/user.controller.js";
const userRouter = express.Router();

userRouter.get('/users', listUser)
userRouter.get('/user/:id', getUserId)
userRouter.patch('/user/:id', updateUser)
userRouter.delete('/user/:id', removeUser)
userRouter.patch('/users/:id/profile-image', updateProfileImage)
userRouter.patch('/user/:id/task', (req, res) => {
  res.send("Test submit task")
})

export default userRouter;