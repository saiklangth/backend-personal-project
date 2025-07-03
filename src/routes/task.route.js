import express from "express";
const taskRouter = express.Router();

taskRouter.post('/task', (req, res) => {
  res.send("test craete task")
})
taskRouter.get('/task', (req, res) => {
  res.send("test get all task")
})
taskRouter.patch('/task/:id', (req, res) => {
  res.send("test update task")
})
taskRouter.delete('/task/:id', (req, res) => {
  res.send("test delete task")
})
taskRouter.get('/project/:id/tasks', (req, res) => {
  res.send("test get all task from project")
})
taskRouter.get('/user/:id/tasks', (req, res) => {
  res.send("test get all user from task")
})

export default taskRouter;