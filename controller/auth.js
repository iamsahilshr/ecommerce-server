const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Joi = require('joi')

const User = require("../model/User")

const signup = async (req, res) => {
    try {
        const signupValidationSchema = Joi.object({
            name: Joi.string().required(),
            email: Joi.string().email().required(),
            password: Joi.string().required(),
            role: Joi.string().valid('buyer', 'seller').required()
        })

        let validationStatus = signupValidationSchema.validate(req.body, { abortEarly: false })

        if (validationStatus.error) {
            let formattedErrors = validationStatus.error.details.map((el) => {
                return {
                    message: el.message,
                    field: el.path[0]
                }
            })
            return res.status(400).send({
                message: "Bad Request",
                error: formattedErrors
            })
        }

        let existingUser = await User.findOne({ email: req.body.email })

        if (existingUser) {
            return res.status(400).send({
                message: "Bad Request",
                error: [{
                    message: "Email already registered.",
                    field: "email"
                }]
            })
        }

        let hashedPassword = await bcrypt.hash(req.body.password, 10)

        let user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
            role: req.body.role
        })
        res.send(user)
    } catch (err) {
        res.status(500).send("Server Error")
    }
}

const login = async (req, res) => {
    try {
        let user = await User.findOne({ email: req.body.email })

        if (user) {
            user = user.toObject()
            const matchPassword = await bcrypt.compare(req.body.password, user.password)

            if (matchPassword) {
                delete user.password

                const JWT_SECRET_KEY = 'shhhhh'
                let token = jwt.sign(user, JWT_SECRET_KEY)
                user.token = token

                return res.send(user)
            }
        }
        res.status(401).send({
            msg: "Invalid Credentials"
        })
    } catch (err) {
        res.status(500).send("Server Error")
    }
}

module.exports = { signup, login }