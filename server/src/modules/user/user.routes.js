import express from 'express'
const router = express.Router()
import { register, login, getMe } from './user.controller.js'
import { verifyToken } from '../../config/verifyToken.js'

router.post('/register', register)
router.post("/login", login)
router.get("/me", verifyToken, getMe)




export default router

