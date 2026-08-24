import express from 'express'
const router = express.Router()
import { createTable, getAllTable, updateTable, deleteTable } from './table.controller.js'

router.post("/add-table", createTable)
router.get("/get-all", getAllTable)
router.put("/upate/:id", updateTable)
router.delete("/delete/:id", deleteTable)

export default router;