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
    const token = jwt.sign(payload, process.env.SECRET, { expiresIn: "20s" })

    const refreshToken = jwt.sign(payload, process.env.REFRESH_SECRET, { expiresIn: "30d" })
    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiredAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    })

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: false,
      maxAge: 30 * 24 * 60 * 60 * 1000
    })

    res.json({ message: `Welcome ${user.firstName}`, payload: payload, token: token })
  } catch (error) {
    next(error)
  }
}

// export const refresh = async (req, res, next) => {
//   try {
//     const oldAccessToken = req.cookies.refreshToken
//     console.log('oldToken', oldAccessToken)
//     if (!oldAccessToken) createError(401, 'No refresh token')
//     const oldRefresh = await prisma.refreshToken.findFirst({
//       where: { token: oldAccessToken }
//     })
//     userId = oldRefresh ? oldRefresh : userId
//     if (!oldRefresh) createError(401, 'Refresh token not found')
//     const newRefreshToken = jwt.sign(
//       { userId: userId },
//       process.env.SECRET,
//       { expiresIn: "1m" }
//     )
//     res.status(200).json({ message: 'refresh token received' })
//   } catch (error) {
//     console.log(error)
//   }
// }

export const refresh = async (req, res, next) => {
  try {
    // 1. ดึง Refresh Token จาก httpOnly cookie
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      return next(createError(401, 'You are not authenticated! No refresh token provided.'));
    }

    // 2. ตรวจสอบว่า Refresh Token นี้มีอยู่ในฐานข้อมูลของเราหรือไม่
    const dbToken = await prisma.refreshToken.findFirst({
      where: { token: refreshToken }
    });

    // ถ้าไม่พบใน DB แสดงว่าเป็น Token ที่ไม่ถูกต้องหรือถูก revoke ไปแล้ว
    if (!dbToken) {
      return next(createError(403, 'Refresh token is not valid!'));
    }

    // (Optional but recommended) ตรวจสอบวันหมดอายุที่เก็บใน DB
    if (new Date() > dbToken.expiredAt) {
      // สามารถลบ token ที่หมดอายุออกจาก DB ตรงนี้ได้
      await prisma.refreshToken.delete({ where: { id: dbToken.id } });
      return next(createError(403, 'Refresh token has expired. Please log in again.'));
    }

    // 3. Verify ตัว Token ด้วย SECRET KEY เพื่อให้แน่ใจว่าไม่ถูกปลอมแปลง
    // และดึงข้อมูล payload (id, email, role) ออกมา
    jwt.verify(refreshToken, process.env.REFRESH_SECRET, async (err, decodedPayload) => {
      if (err) {
        // ถ้า verify ไม่ผ่าน (เช่น key ไม่ตรง, token หมดอายุ)
        return next(createError(403, 'Refresh token is not valid or expired!'));
      }

      // 4. สร้าง Access Token ตัวใหม่ โดยใช้ payload จาก Refresh Token
      const newPayload = {
        id: decodedPayload.id,
        email: decodedPayload.email,
        role: decodedPayload.role
      };

      const newAccessToken = jwt.sign(newPayload, process.env.SECRET, {
        expiresIn: '20s' // ตั้งค่าอายุให้เท่ากับ Access Token เดิม
      });

      // 5. ส่ง Access Token ตัวใหม่กลับไปให้ Client
      res.json({ accessToken: newAccessToken });
    });

  } catch (error) {
    next(error);
  }
};