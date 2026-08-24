import mongoose from 'mongoose'

const tableSchema = new mongoose.Schema({
    number: { type: Number, required: true, unique: true },
    capacity: { type: Number, required: true, default: 2 },
    status: { type: String, required: true, enum: ["Available", "Occupied", "Reserved"] }
}, {
    timestamps: true
})

const Table = new mongoose.model("Table", tableSchema)
export default Table;