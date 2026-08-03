const express = require('express')

const { checkAuthentication, checkIsSeller, checkIsBuyer } = require('../middleware/checkAuthentication')
const { fetchProduct, createProduct, updateProduct, deleteProduct } = require('../controller/products')

const router = express.Router()

router.get('', fetchProduct)
router.post('', checkAuthentication, checkIsSeller, createProduct)
router.put('/edit/:id', checkAuthentication, checkIsSeller, updateProduct)
router.delete('/delete/:id', checkAuthentication, checkIsSeller, deleteProduct)

module.exports = router