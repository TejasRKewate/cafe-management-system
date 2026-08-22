import mongoose from 'mongoose'

export const ConnectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/cafe")
        console.log("Database is connect")
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}