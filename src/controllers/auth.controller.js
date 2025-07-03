import prisma from "../config/prisma.config.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import createError from "../utils/create-error.js";

export const register = async (req, res, next) => {
  try {
    // console.log(req.body)
    const { firstName, lastName, userName, email, password, confirmPassword, mobile } = req.body
    const user = await prisma.user.findFirst({
      where: {
        email: email
      }
    })
    if (user) {
      createError(400, 'Email already exists !')
    }
    const hashPassword = bcrypt.hashSync(password, 10)
    const result = await prisma.user.create({
      data: {
        firstName: firstName,
        lastName: lastName,
        userName: userName,
        email: email,
        password: hashPassword,
        mobile: mobile
      }
    })

    res.json({ message: `Register ${result.firstName} success!` })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    // console.log(req.body)
    const { email, password } = req.body
    const user = await prisma.user.findFirst({
      where: {
        email: email
      }
    })
    if (!user) {
      createError(400, 'Email or Password is invalid !')
    }
    const checkPassword = bcrypt.compareSync(password, user.password)
    if (!checkPassword) {
      createError(400, 'Email or Password is invalid !')
    }
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role
    }
    const token = jwt.sign(payload, process.env.SECRET, { expiresIn: "30d" })

    res.json({ message: `Welcome ${user.firstName}`, payload: payload, token: token })
  } catch (error) {
    next(error)
  }
}