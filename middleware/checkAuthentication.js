const jwt = require('jsonwebtoken')

function checkAuthentication(req, res, next) {
    try {
        let token = req.headers.authorization.replace("Bearer ", "")

        const JWT_SECRET_KEY = 'shhhhh'
        let decoded = jwt.verify(token, JWT_SECRET_KEY)

        let user = decoded
        req.user = user
        next()
    } catch {
        res.status(401).send({
            message: "Unauthenticated"
        })
    }
}

function checkIsSeller(req, res, next) {
    if (req.user.role === "seller") {
        next()
    } else {
        res.status(403).send({
            message: "Access Denied: Only for Seller"
        })
    }
}

function checkIsBuyer(req, res, next) {
    if (req.user.role === "buyer") {
        next()
    } else {
        res.status(403).send({
            message: "Access Denied: Only for Buyer"
        })
    }
}

module.exports = { checkAuthentication, checkIsSeller, checkIsBuyer }