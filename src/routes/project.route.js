import express from "express";
import { createProject, getProjectId, listProject, removeProject, updateProject } from "../controllers/project.controller.js";
import { adminCheck, authCheck } from "../middlewares/authenticate.middleware.js";
const projectRouter = express.Router();

projectRouter.post('/project', authCheck, adminCheck, createProject)
projectRouter.get('/projects', authCheck, adminCheck, listProject)
projectRouter.get('/project/:id', authCheck, adminCheck, getProjectId)
projectRouter.patch('/project/:id', authCheck, adminCheck, updateProject)
projectRouter.delete('/project/:id', authCheck, adminCheck, removeProject)
projectRouter.get('/project/:id/users', (req, res) => {
  res.send("test get user project")
})

export default projectRouter;