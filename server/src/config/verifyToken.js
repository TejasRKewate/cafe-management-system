import jwt from 'jsonwebtoken'
import User from '../modules/user/user.model.js'

const secretKey = process.env.JWT_SECRET || "qwertasdfg!@#$"

export const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token not found or malformed" })
        }

        const token = authHeader.split(" ")[1]
        // Use decode.id or decode._id based on how you signed the payload
        const decode = jwt.verify(token, secretKey)

        const user = await User.findById(decode.id || decode._id).select("-password")
        if (!user) {
            return res.status(401).json({ message: "User no longer exists" })
        }

        req.user = user
        next()
    } catch (error) {
        console.error("JWT Verification Error:", error.message)
        return res.status(401).json({ message: "Invalid or expired token" })
    }
}