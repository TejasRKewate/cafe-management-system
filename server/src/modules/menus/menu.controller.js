import Menus from './menu.model.js'

export const createMenu = async (req, res) => {
    try {
        const { name, description, category, price } = req.body
        if (!name || !description || !category) {
            return res.status(400).json({ message: "name,description,category not must be empty" })
        }
        if (price <= 10) {
            return res.status(400).json({ message: "Keep price minimum 10" })
        }
        const existsItem = await Menus.findOne({ name })

        if (existsItem) {
            return res.status(409).json({ message: "Item is already exists" })
        }

        const item = await Menus({
            name, description, category, price
        })

        await item.save()
        return res.status(201).json({ message: "Item added successfully" })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            message: error.message,
        })
    }
}

const getMenus = async () => {
    try {
        const { category } = req.params
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            message: error.message,
        })
    }
}