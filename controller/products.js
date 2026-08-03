const path = require('path')
const jwt = require('jsonwebtoken')

const Product = require("../model/Product")

const fetchProduct = async (req, res) => {
    try {
        let searchTerm = req.query.search || ""
        let sort = { createdAt: -1 }

        if (req.query.sort === "dateAsc") {
            sort = { createdAt: 1 }
        } else if (req.query.sort === "dateDesc") {
            sort = { createdAt: -1 }
        }

        let products = await Product.find({ name: RegExp(searchTerm, "i") })
            .sort(sort)

        res.status(200).send(products)
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const createProduct = async (req, res) => {
    try {
        let image = ""
        const uploadedFile = req.files?.image

        if (uploadedFile) {
            const fileName = path.parse(uploadedFile.name).name
            const extension = path.extname(uploadedFile.name)

            const file = `${fileName}-${Date.now()}${extension}`
            const finalPath = path.join(path.resolve(), "uploads", file)

            await uploadedFile.mv(finalPath)

            image = `/uploads/${file}`
        }

        let product = await Product.create({
            ...req.body,
            user: req.user._id,
            image
        })
        res.send({
            message: "Product Fetched",
            product
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const updateProduct = (req, res) => {
    res.send({
        message: "Product Updated"
    })
}

const deleteProduct = (req, res) => {
    res.send({
        message: "Product Deleted"
    })
}

module.exports = { fetchProduct, createProduct, updateProduct, deleteProduct }