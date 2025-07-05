import prisma from "../config/prisma.config.js";
import createError from "../utils/create-error.js";
import cloudinary from "../config/cloudinary.config.js";
import path from "path";
import fs from "fs/promises";

export const addImageTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const file = req.file
    // console.log(file)
    if (!file) {
      createError(400, 'No image uploaded.')
    }
    const taskId = await prisma.task.findFirst({
      where: { id: Number(id) }
    })
    if (!taskId) {
      createError(400, 'Not Found Task Id !')
    }
    const uploadPic = await cloudinary.uploader.upload(req.file.path, {
      overwrite: true,
      public_id: path.parse(req.file.path).name
    })
    await fs.unlink(req.file.path)
    const image = await prisma.image.create({
      data: {
        path: uploadPic.secure_url,
        taskId: Number(id)
      }
    })
    res.json({ message: 'uploaded successfully', image })
  } catch (error) {
    next(error)
  }
}

export const allImage = async (req, res, next) => {
  try {
    const image = await prisma.image.findMany()
    res.json({ image })
  } catch (error) {
    next(error)
  }
}

export const getImageFromTaskId = async (req, res, next) => {
  try {
    const { id } = req.params
    const image = await prisma.image.findMany({
      where: { taskId: Number(id) }
    })
    // ถ้าไม่มีรูปจะแสดง null ในการค้นหา
    const haveTaskId = await prisma.image.findFirst({
      where: { taskId: Number(id) }
    })
    if (!haveTaskId) {
      createError(400, 'Not Found Task Id !')
    }
    res.json({ image })
  } catch (error) {
    next(error)
  }
}

export const removeImage = async (req, res, next) => {
  try {
    const { id } = req.params
    const hasImage = await prisma.image.findFirst({
      where: { id: Number(id) }
    })
    if (!hasImage) {
      createError(400, 'Not Found Image Id !')
    }
    const image = await prisma.image.delete({
      where: { id: Number(id) }
    })
    res.json({ message: 'Delete successfully', image })
  } catch (error) {
    next(error)
  }
}