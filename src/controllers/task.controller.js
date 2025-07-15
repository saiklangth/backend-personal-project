import prisma from "../config/prisma.config.js";
import createError from "../utils/create-error.js";

export const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, projectId, userId, dueDate } = req.body
    const hasProjectId = await prisma.project.findFirst({
      where: { id: Number(projectId) }
    })
    if (!hasProjectId) {
      createError(400, 'Not Found Project Id !')
    }
    const hasUserId = await prisma.user.findFirst({
      where: { id: Number(userId) }
    })
    if (!hasUserId) {
      createError(400, 'Not Found User Id !')
    }
    const task = await prisma.task.create({
      data: {
        title: title,
        description: description,
        status: status,
        priority: priority,
        projectId: projectId,
        userId: userId,
        dueDate: new Date(dueDate)
      }
    })
    const hasProjectUser = await prisma.projectUser.findFirst({
      where: {
        userId: Number(userId),
        projectId: Number(projectId),
      }
    })
    if (!hasProjectUser) {
      await prisma.projectUser.create({
        data: {
          userId: Number(userId),
          projectId: Number(projectId)
        }
      })
    }
    res.json({ task })
  } catch (error) {
    next(error)
  }
}

export const listTask = async (req, res, next) => {
  try {
    const task = await prisma.task.findMany()
    res.json({ task })
  } catch (error) {
    next(error)
  }
}

export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const { title, description, status, priority, file, dueDate, userId } = req.body
    const hasUserId = await prisma.task.findFirst({
      where: { userId: Number(userId) }
    })
    if (!hasUserId) {
      createError(400, 'Not Found User Id !')
    }
    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: {
        title: title,
        description: description,
        status: status,
        priority: priority,
        file: file,
        dueDate: new Date(dueDate),
        userId: Number(userId)
      }
    })
    res.json({ task })
  } catch (error) {
    next(error)
  }
}

export const removeTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const task = await prisma.task.delete({
      where: { id: Number(id) }
    })
    const checkOtherTaskUserProject = await prisma.task.findMany({
      where: {
        userId: task.userId,
        projectId: task.projectId
      }
    })
    if (checkOtherTaskUserProject.length === 0) {
      await prisma.projectUser.deleteMany({
        where: {
          userId: task.userId,
          projectId: task.projectId
        }
      })
    }
    res.json({ message: 'Delete successfully', task })
  } catch (error) {
    next(error)
  }
}

export const getTaskFromProjectId = async (req, res, next) => {
  try {
    const { id } = req.params
    const taskFromProject = await prisma.task.findMany({
      where: { projectId: Number(id) }
    })
    res.json({ taskFromProject })
  } catch (error) {
    next(error)
  }
}

export const getTaskFromUserId = async (req, res, next) => {
  try {
    const { id } = req.params
    const taskFromUser = await prisma.task.findMany({
      where: { userId: Number(id) }
    })
    res.json({ task: taskFromUser })
  } catch (error) {
    next(error)
  }
}