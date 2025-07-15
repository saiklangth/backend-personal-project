import prisma from "../config/prisma.config.js";
import createError from "../utils/create-error.js";
import jwt from "jsonwebtoken";

export const authCheck = (req, res, next) => {
  try {
    const header = req.headers.authorization
    // console.log(header)
    if (!header) {
      createError(401, "Token is missing !")
    }
    const token = header.split(' ')[1]
    // console.log(token)
    jwt.verify(token, process.env.SECRET, (error, decode) => {
      console.log(decode)
      if (error) {
        createError(401, 'Token is invalid !')
      }
      req.user = decode
      next()
    })
  } catch (error) {
    next(error)
  }
}

export const adminCheck = async (req, res, next) => {
  try {
    const { email } = req.user
    const adminUser = await prisma.user.findFirst({
      where: { email: email }
    })
    if (!adminUser || adminUser.role !== 'ADMIN') {
      createError(403, 'Access denied: Admin Only !')
    }
    next()
  } catch (error) {
    next(error)
  }
}

export const isTaskOwner = async (req, res, next) => {
  try {
    const { id } = req.params
    const task = await prisma.task.findUnique({
      where: { id: Number(id) }
    })
    if (!task) {
      createError(400, 'Task not found !')
    }
    if (req.user.role === 'ADMIN') {
      return next()
    }
    if (task.userId !== req.user.id) {
      createError(403, 'This is not your task !!')
    }
    next()
  } catch (error) {
    next(error)
  }
}

export const isUserOwner = async (req, res, next) => {
  try {
    const { id } = req.params
    if (req.user.role === 'ADMIN') {
      return next()
    }
    if (req.user.id !== Number(id)) {
      createError(403, 'This is not your task !!')
    }
    next()
  } catch (error) {
    next(error)
  }
}