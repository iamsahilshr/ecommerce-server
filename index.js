const express = require('express')
const fileUpload = require('express-fileupload')
require('./config/database')

const app = express()

const authRoute = require('./route/auth')
const productRoute = require('./route/product')

app.use(express.json())
app.use(fileUpload())
app.use('/uploads', express.static('uploads'))

app.use('/api', authRoute)
app.use('/api/products', productRoute)

app.listen(8000, () => {
    console.log('Server is running on http://localhost:8000')
})