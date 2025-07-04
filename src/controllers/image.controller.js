import prisma from "../config/prisma.config.js";
import createError from "../utils/create-error.js";

export const addImageTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const file = req.file
    if (!file) {
      createError(400, 'No image upload.')
    }
    const image = await prisma.image.create({
      data: {
        path: file.path,
        taskId: Number(id)
      }
    })
    res.json({ message: 'uploaded successfully', image })
  } catch (error) {
    next(error)
  }
}