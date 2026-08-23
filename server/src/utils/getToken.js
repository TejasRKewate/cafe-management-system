import jwt from 'jsonwebtoken'
const secretKey = process.env.JWT_SECRET || "qwertasdfg!@#$"
export const getToken = (userId) => {
    const token = jwt.sign({ _id: userId }, secretKey, { expiresIn: "7d" })
    return token;
}