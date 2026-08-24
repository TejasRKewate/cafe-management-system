import Menus from './menu.model.js'

export const createMenu = async (req, res) => {
    try {
        const { name, description, category, price, imageUrl } = req.body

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
        if (!req.file) {
            return res.status(400).json({ message: "Image file is required" })
        }
        const item = await Menus({
            name, description, category, price, imageUrl: req.file.path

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

export const getMenus = async (req, res) => {
    try {
        const { category } = req.query
        const filter = category ? { category } : {}
        const menus = await Menus.find(filter)
        // if (menus.length <= 0) {
        //     res.status(200).json({ message: "Not found" })
        // }
        return res.status(200).json({ data: menus })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            message: error.message,
        })
    }
}