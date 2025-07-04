import express from "express";
import { createTask, getTaskFromProjectId, getTaskFromUserId, listTask, removeTask, updateTask } from "../controllers/task.controller.js";
const taskRouter = express.Router();

taskRouter.post('/task', createTask)
taskRouter.get('/task', listTask)
taskRouter.patch('/task/:id', updateTask)
taskRouter.delete('/task/:id', removeTask)
taskRouter.get('/project/:id/tasks', getTaskFromProjectId)
taskRouter.get('/user/:id/tasks', getTaskFromUserId)

export default taskRouter;