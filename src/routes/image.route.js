import express from "express";
import { addImageTask, allImage, getImageFromTaskId, removeImage } from "../controllers/image.controller.js";
import upload from "../middlewares/upload.middleware.js";
import { adminCheck, authCheck } from "../middlewares/authenticate.middleware.js";
const imageRouter = express.Router();

imageRouter.post('/task/:id/images', upload.single('image'), authCheck, addImageTask)
imageRouter.get('/images', authCheck, adminCheck, allImage)
imageRouter.get('/task/:id/images', authCheck, getImageFromTaskId)
imageRouter.delete('/image/:id', authCheck, removeImage)

export default imageRouter;