import { object, ref, string } from "yup";

export const registerSchema = object({
  firstName: string().required("กรุณากรอกชื่อ"),
  lastName: string().required("กรุณากรอกนามสกุล"),
  userName: string().min(4, "Username ต้องมากกว่า 4 ตัว"),
  email: string().email("Email ไม่ถูกต้อง").required("กรุณากรอก Email"),
  password: string().min(4, "Password ต้องมากกว่า 4 ตัว"),
  confirmPassword: string().oneOf([ref("password"), null], "Confirm Password Wrong"),
  mobile: string().min(10, "เบอร์โทรศัพท์ไม่ถูกต้อง").required("กรุณากรอกเบอร์โทรศัพท์"),
})

export const loginSchema = object({
  email: string().email("Eamil ไม่ถูกต้อง").required("กรุณากรอก Email"),
  password: string().min(4, "Password ต้องมากกว่า 4 ตัว")
})

export const validate = (schema) => async (req, res, next) => {
  try {
    await schema.validate(req.body, { abortEarly: false })
    next()
  } catch (error) {
    // console.log(error)
    const errMsg = error.errors.map((el) => el)
    // console.log(errMsg)
    const errTxt = errMsg.join(",")
    // console.log(errTxt)
    const mergeErr = new Error(errTxt)
    next(mergeErr)
  }
}