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
      where: {
        email: email
      }
    })
    if(!adminUser || adminUser.role !== 'ADMIN') {
      createError(403, 'Access denied: Admin Only !')
    }
  } catch (error) {
    next(error)
  }
}