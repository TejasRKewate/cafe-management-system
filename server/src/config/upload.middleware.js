import multer from 'multer'
import path from 'path'
import fs from 'fs'

// Ensure destination folder exists
const uploadDir = 'uploads'
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir)
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase()
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`
        cb(null, `${uniqueSuffix}${ext}`)
    }
})

const fileFilter = (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
        cb(null, true)
    } else {
        cb(new Error("Only image files are allowed"), false)
    }
}

export const uploads = multer({
    storage,
    fileFilter,
    limits: {
        files: 1, // Single image per menu item
        fileSize: 5 * 1024 * 1024 // 5 MB
    }
})