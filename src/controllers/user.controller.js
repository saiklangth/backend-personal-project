// import { Status } from "@prisma/client";
import prisma from "../config/prisma.config.js";
import createError from "../utils/create-error.js";

export const getMe = async (req, res, next) => {
  try {
    const { id } = req.user
    // console.log(id)
    const user = await prisma.user.findFirst({
      where: { id: Number(id) },
      // select: {
      //   id: true,
      //   firstName: true,
      //   lastName: true,
      //   userName: true,
      //   email: true,
      //   mobile: true,
      //   role: true,
      //   profileImage: true,
      //   createdAt: true,
      //   updatedAt: true
      // }
      omit: { password: true }
    })
    res.json({ result: user })
  } catch (error) {
    next(error)
  }
}

export const listUser = async (req, res, next) => {
  try {
    const user = await prisma.user.findMany({
      omit: {
        password: true,
        createdAt: true,
        updatedAt: true,
      }
    })
    res.json({ result: user })
  } catch (error) {
    next(error)
  }
}

export const getUserId = async (req, res, next) => {
  try {
    const { id } = req.params
    const user = await prisma.user.findFirst({
      where: {
        id: Number(id)
      },
      omit: {
        password: true,
        createdAt: true,
        updatedAt: true,
      }
    })
    res.json({ message: user })
  } catch (error) {
    next(error)
  }
}

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params
    const { firstName, lastName, mobile, role } = req.body
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: {
        firstName: firstName,
        lastName: lastName,
        mobile: mobile,
        role: role
      }
    })
    res.json({ message: 'Update success' })
  } catch (error) {
    next(error)
  }
}

export const removeUser = async (req, res, next) => {
  try {
    const { id } = req.params
    const user = await prisma.user.delete({
      where: { id: Number(id) }
    })
    res.json({ message: `Delete ${user.firstName} success` })
  } catch (error) {
    next(error)
  }
}

export const updateProfileImage = async (req, res, next) => {
  try {
    const { id } = req.params
    const { profileImage } = req.body
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { profileImage: profileImage }
    })
    res.json({ message: `Update profile ${user.firstName} success` })
  } catch (error) {
    next(error)
  }
}

export const startTask = async (req, res, next) => {
  try {
    const { taskId } = req.params
    const task = await prisma.task.findUnique({
      where: { id: Number(taskId) }
    })
    if (!task) {
      return next(createError(404, 'Task not found'))
    }

    if (task.userId !== req.user.id) {
      return next(createError(403, 'You can not start this task'))
    }

    if (task.status !== 'PENDING') {
      return next(createError(400, 'Task already started or completed'))
    }
    const updateStatus = await prisma.task.update({
      where: { id: Number(taskId) },
      data: {
        status: 'INPROGRESS',
        updatedAt: new Date()
      }
    })

    const tasksInProject = await prisma.task.findMany({
      where: { projectId: Number(task.projectId) }
    })
    console.log("task.projectId:", task.projectId);
    const allComplete = tasksInProject.every(t => t.status === 'COMPLETE')
    const anyInProgress = tasksInProject.some(t => t.status === 'INPROGRESS')

    let newStatus = 'PENDING'
    if (allComplete) newStatus = 'COMPLETE'
    else if (anyInProgress) newStatus = 'INPROGRESS'
    console.log("New Status (before update):", newStatus)

    const project = await prisma.project.update({
      where: { id: Number(task.projectId) },
      data: { status: newStatus }
    })
    console.log("Updated Project:", project)
    res.json({ message: 'Task started', task: updateStatus })
  } catch (error) {
    next(error)
  }
}

export const submitTask = async (req, res, next) => {
  try {
    const { taskId } = req.params
    const { description = "", file = "" } = req.body || {}
    const task = await prisma.task.findUnique({
      where: { id: Number(taskId) }
    })
    if (!task) {
      createError(404, 'Task not found')
    }
    if (task.userId !== req.user.id) {
      createError(403, 'You can not submit this task')
    }
    if (task.status === 'COMPLETE') {
      createError(400, 'Task already submitted')
    }
    const updateStatus = await prisma.task.update({
      where: { id: Number(taskId) },
      data: {
        description: description,
        file: file,
        status: 'COMPLETE',
        updatedAt: new Date()
      }
    })

    const tasksInProject = await prisma.task.findMany({
      where: { projectId: Number(task.projectId) }
    })
    const allComplete = tasksInProject.every(t => t.status === 'COMPLETE')
    const anyInProgress = tasksInProject.some(t => t.status === 'INPROGRESS')

    let newStatus = 'PENDING'
    if (allComplete) newStatus = 'COMPLETE'
    else if (anyInProgress) newStatus = 'INPROGRESS'
    console.log("New Status (before update):", newStatus)

    const project = await prisma.project.update({
      where: { id: Number(task.projectId) },
      data: { status: newStatus }
    })
    res.json({ message: 'Task submitted successfully', task: updateStatus })
  } catch (error) {
    next(error)
  }
}