import bcrypt from 'bcrypt'
import { UserModel } from '../models/user.schema'
import { generateToken } from '../helper/token.helper'
import { assertExists, throwError } from '../utils/custorm.response'
import { USER } from '../utils/message'
interface User {
  name?: string
  email: string
  password: string
}
interface UpdateUser {
  name?: string
  email?: string
  password?: string
  id?: string
}
export const signUpService = async (UserBody: User) => {
  try {
    UserBody.password = await bcrypt.hash(UserBody.password, 10)
    await UserModel.create(UserBody)
  } catch (error) {
    console.log(error)
    throwError(USER.ERROR.CREATE_FAILED)
  }
}

export const loginService = async (userBody: User) => {
  try {
    const user = await UserModel.findOne({ email: userBody.email })
    if (!user) {
      assertExists(user, USER.ERROR.INVALID_CREDENTIALS)
    }
    let token = ''
    if (user) {
      const password = await bcrypt.compare(userBody.password, user.password)
      if (!password) throwError(USER.ERROR.INVALID_CREDENTIALS)

      token = generateToken({ userId: user._id.toString(), role: user.role })
      console.log('tttt', token)
    }
    return {
      token,
      user,
    }
  } catch (error) {
    console.log(error)
    throwError(USER.ERROR.LOGIN_FAILED)
  }
}

export const deleteUserService = async (id: string) => {
  try {
    return await UserModel.findByIdAndDelete(id)
  } catch (error) {
    console.log(error)
    throwError(USER.ERROR.DELETE_FAILED)
  }
}

export const updateProfileService = async (
  profileDataForUpdataion: UpdateUser
) => {
  try {
    const id = profileDataForUpdataion.id
    delete profileDataForUpdataion.id
    return await UserModel.findByIdAndUpdate(id, profileDataForUpdataion, {
      new: true,
    })
  } catch (error) {
    console.log(error)
    throwError(USER.ERROR.UPDATE_FAILED)
  }
}

export const forgetPassword = async (email: string) => {
  try {
    const user = await UserModel.findOne({ email })
    if (!user) throw new Error('Invalid email')
    return generateToken({ userId: user._id.toString(), role: user.role })
  } catch (error) {
    console.log(error)
    throwError(USER.ERROR.DELETE_FAILED)
  }
}

export const changePasswordService = async (
  email: string,
  newPassword: string
) => {
  const user = await UserModel.findOne({ email })
  if (user) {
    const decodedPassword = await bcrypt.compare(newPassword, user?.password)
    if (decodedPassword) throw new Error('use different password')
    newPassword = await bcrypt.hash(newPassword, 10)
    user.password = newPassword
    await user.save()
  }
  return true
}
