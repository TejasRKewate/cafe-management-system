import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { ConnectDB } from './config/database.js'
import userRoutes from './modules/user/user.routes.js'
import menuRoutes from './modules/menus/menu.routes.js'
import tableRoutes from './modules/table/table.routes.js'
dotenv.config()


const app = express()

//Database connection
ConnectDB()

//middleware
app.use(express.json())
app.use(cors())

//routes
app.use("/api/auth", userRoutes)
app.use("/api/menu", menuRoutes)
app.use("/api/table", tableRoutes)

app.get('/', (req, res) => {
    res.send("Hello server")
})

app.listen(8080, () => {
    console.log("Server is running on port 8080")
})