import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: {
        type: String,
        enum: ["Coffee", "Tea", "Milk Shake", "Desart", "Sandwich", "Pestries", "Pizza", "Sancks"]
    },
    imageUrl: { type: String, default: " " },
    price: { type: Number, required: true, min: 10 }
}, {
    timestamps: true
})

const Menus = new mongoose.model("Menu", menuSchema)
export default Menus
