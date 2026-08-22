import express from 'express'
import cors from 'cors'
import { ConnectDB } from './config/database.js'

const app = express()

//middleware
app.use(express.json())
app.use(cors())

//Database connection
ConnectDB()

app.get('/', (req, res) => {
    res.send("Hello server")
})

app.listen(8080, () => {
    console.log("Server is running on port 8080")
})