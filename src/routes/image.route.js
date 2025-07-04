import express from "express";
import { addImageTask } from "../controllers/image.controller.js";
const imageRouter = express.Router();

imageRouter.post('/task/:id/images', addImageTask)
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