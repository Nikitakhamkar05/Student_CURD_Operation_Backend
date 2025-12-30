const jwt = require('jsonwebtoken')

const JWT_SECRET_KEY = "STUDENT@JWT#2025SECRET"

exports.generateToken = (user) => {
    return jwt.sign({
        id: user.id,
        emailAddress: user.emailAddress,
        role: user.role
    }, JWT_SECRET_KEY, { expiresIn: '2h' })
}

exports.verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET_KEY)
}
