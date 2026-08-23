import express from 'express'
const router = express.Router()
import { createMenu } from "./menu.controller.js"

router.post("/add-item", createMenu)

export default router;