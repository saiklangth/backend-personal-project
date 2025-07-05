import express from "express";
import { addImageTask, allImage, getImageFromTaskId, removeImage } from "../controllers/image.controller.js";
import upload from "../middlewares/upload.middleware.js";
const imageRouter = express.Router();

imageRouter.post('/task/:id/images', upload.single('image'), addImageTask)
imageRouter.get('/images', allImage)
imageRouter.get('/task/:id/images', getImageFromTaskId)
imageRouter.delete('/image/:id', removeImage)

export default imageRouter;