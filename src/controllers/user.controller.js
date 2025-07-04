import prisma from "../config/prisma.config.js";

export const listUser = async (req, res, next) => {
  try {
    const user = await prisma.user.findMany({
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
    res.json({message: `Update profile ${user.firstName} success`})
  } catch (error) {
    next(error)
  }
}