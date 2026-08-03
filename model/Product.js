const mongoose = require('mongoose')

const Schema = mongoose.Schema
const ObjectId = Schema.ObjectId

const productSchema = new Schema({
    name: String,
    price: Number,
    quantity: Number,
    user: {
        type: ObjectId,
        ref: "User",
        required: true
    },
    image: String
}, {
    timestamps: true
})

const Product = mongoose.model('Product', productSchema)

module.exports = Product