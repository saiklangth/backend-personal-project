import express from "express";
import { createTask, getTaskFromProjectId, getTaskFromUserId, listTask, removeTask, updateTask } from "../controllers/task.controller.js";
import { adminCheck, authCheck, isTaskOwner, isUserOwner } from "../middlewares/authenticate.middleware.js";
const taskRouter = express.Router();

taskRouter.post('/task', authCheck, adminCheck, createTask)
taskRouter.get('/task', authCheck, adminCheck, listTask)
taskRouter.patch('/task/:id', authCheck, isTaskOwner, updateTask)
taskRouter.delete('/task/:id', authCheck, adminCheck, removeTask)
taskRouter.get('/project/:id/tasks', authCheck, adminCheck, getTaskFromProjectId)
taskRouter.get('/user/:id/tasks', authCheck, isUserOwner, getTaskFromUserId)

export default taskRouter;