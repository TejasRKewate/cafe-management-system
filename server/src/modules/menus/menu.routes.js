import express from 'express'
const router = express.Router()
import { createMenu, getMenus } from "./menu.controller.js"
import { uploads } from '../../config/upload.middleware.js'

router.post("/add-item", uploads.single('image'), createMenu)
router.get('/menus', getMenus)

export default router;