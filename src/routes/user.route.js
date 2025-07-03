import express from "express";
const userRouter = express.Router();

userRouter.get('/users', (req, res) => {
  res.send("Test get all user")
})
userRouter.get('/user/:id', (req, res) => {
  res.send("Test get user from id")
})
userRouter.patch('/user/:id', (req, res) => {
  res.send("Test patch user from id")
})
userRouter.delete('/user/:id', (req, res) => {
  res.send("Test delete user from id")
})
userRouter.patch('/users/:id/profile-image', (req, res) => {
  res.send("Test update profile")
})
userRouter.patch('/user/:id/task', (req, res) => {
  res.send("Test submit task")
})

export default userRouter;