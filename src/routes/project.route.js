import express from "express";
import { createProject, getProjectId, listProject, removeProject, updateProject } from "../controllers/project.controller.js";
const projectRouter = express.Router();

projectRouter.post('/project', createProject)
projectRouter.get('/projects', listProject)
projectRouter.get('/project/:id', getProjectId)
projectRouter.patch('/project/:id', updateProject)
projectRouter.delete('/project/:id', removeProject)
projectRouter.get('/project/:id/users', (req, res) => {
  res.send("test get user project")
})

export default projectRouter;