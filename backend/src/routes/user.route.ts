import express from 'express'

import {
  changePasswordController,
  deleteUserController,
  forgetPasswordController,
  loginController,
  logoutController,
  signUpController,
  updateProfileController,
} from '../controllers/user.controller'
import { authentication } from '../middlewares/auth'

const router = express()

router.post('/signup', signUpController)
router.post('/login', loginController)
router.put('/profile', updateProfileController)
router.post('/logout', logoutController)
router.post('/forget-pass', forgetPasswordController)
router.post('/change-pass', changePasswordController)
router.delete('/:id', deleteUserController)

export default router
