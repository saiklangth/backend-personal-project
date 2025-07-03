import express from "express";
const imageRouter = express.Router();

imageRouter.post('/task/:id/images', (req, res) => {
  res.send("create pic to task")
})
imageRouter.get('/images', (req, res) => {
  res.send("get all pic")
})
imageRouter.get('/task/:id/images', (req, res) => {
  res.send("get pic in task")
})
imageRouter.delete('/image/:id', (req, res) => {
  res.send("delete pic in task")
})

export default imageRouter;