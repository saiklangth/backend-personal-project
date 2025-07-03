import express from "express";
const projectRouter = express.Router();

projectRouter.post('/project', (req, res) => {
  res.send("test create project")
})
projectRouter.get('/projects', (req, res) => {
  res.send("test get all projects")
})
projectRouter.get('/project/:id', (req, res) => {
  res.send("test get project from id")
})
projectRouter.patch('/project/:id', (req, res) => {
  res.send("test update project")
})
projectRouter.delete('/project/:id', (req, res) => {
  res.send("test delete project")
})
projectRouter.get('/project/:id/users', (req, res) => {
  res.send("test get user project")
})

export default projectRouter;