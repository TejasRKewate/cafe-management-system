import { getToken } from '../../utils/getToken.js'
import User from './user.model.js'
import bcrypt from 'bcryptjs'

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All feilds are require" })
        }

        const existuser = await User.findOne({ email })
        if (existuser) {
            return res.status(409).json({ message: "email is already used" })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        // const userCount = await User.countDocuments();
        // const role = userCount === 0 ? "admin" : "staff";

        const newUser = await User.create({
            name, email, password: hashPassword
        })

        return res.status(201).json({
            message: "Registration Successful",
            user: newUser
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ message: "Something error in register" })
    }
}


export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: "please enter your credentials" })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ message: "user email not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(404).json({ message: "Invalid Password" })
        }
        const token = await getToken(user._id)
        return res.status(200).json({
            message: "Login Successfully",
            name: user.name,
            email: user.email,
            role: user.role,
            token: token
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ message: "Something error in register" })
    }
}

export const getMe = async (req, res) => {
    try {
        // req.user is already populated by verifyToken without the password
        return res.status(200).json({
            user: req.user
        })
    } catch (error) {
        console.error("GetMe Error:", error.message)
        return res.status(500).json({ message: "Internal server error" })
    }
}