import Table from './table.model.js'

//@desc create table
//@desc post api
export const createTable = async (req, res) => {
    try {
        const { number, capacity, status } = req.body

        if (!number || !capacity || !status) {
            return res.status(400).json({ message: "All feilds are require" })
        }
        const existTable = await Table.findOne({ number })
        if (existTable) {
            return res.status(409).json({ message: "Table number is already exists" })
        }

        const table = await Table({
            number, capacity, status
        })
        await table.save()
        return res.status(200).json({ message: "Table Added Successfuly", table: table })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message })
    }
}

//@desc get all table 
//@desc get api
export const getAllTable = async (req, res) => {
    try {
        const tables = await Table.find({}).sort({ createdAt: 1 })
        return res.status(200).json({ tables })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message })
    }
}

//@desc update Table
//@desc put api

export const updateTable = async (req, res) => {
    try {
        const table = await Table.findByIdAndUpdate(req.params.id, req.body)
        if (!table) {
            return res.status(404).json({ message: "Table not found" })
        }
        return res.status(200).json({ message: "Table update successfuly", table: table })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message })
    }
}

//@desc Delete Table
//@desc Delete api
export const deleteTable = async (req, res) => {
    try {
        const table = await Table.findByIdAndDelete(req.params.id)
        if (!table) {
            return res.status(404).json({ message: "Table not found" })
        }
        return res.status(200).json({ message: "Table delete successfully" })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message })
    }
}