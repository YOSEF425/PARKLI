import mongoose from "mongoose";


export const spots = new mongoose.Schema({
    name: {type: String, required: true},
    address: {type: String, required: true},
    price: {type: Number},
    createdAt: {type: Date, default: Date.now}
})

const spot = mongoose.model('Spots',spots)

export default spot