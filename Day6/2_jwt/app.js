const express = require('express')
const app = express()
const cookiePaser = require('cookie-parser')
app.use(cookiePaser())
const dotenv = require('dotenv')
dotenv.config()

const jwt = require('jsonwebtoken')
const promisify = require('util').promisify

const promisifiedJWTSign = promisify(jwt.sign)
const promisifiedJWTVerify = promisify(jwt.verify)

const {PORT} = process.env
const payload = '1234'
const secretKey = 'I am secret'

app.get('/sign', async(req, res) => {    
    try{
        const authToken = await promisifiedJWTSign({data: payload}, secretKey, {expiresIn: '1hr', algorithm: 'HS256'})
        res.cookie("jwt", authToken, {maxAge: 100000000, httpOnly: true})
        res.status(200).json({
            status: 'Success',
            message: 'Signed the jwt and sending it in console.',
            authToken
        })
    }catch(err){
        res.status(400).json({
            status: 'Failure',
            message: err.message
        })
    }
})

app.get('/verify', async (req, res) => {
    try{
        const token = req.cookies.jwt
        const decodedToken = await promisifiedJWTVerify(token, secretKey)

    res.status(200).json({
        status: 'Sucess',
        message: 'token is decoded',
        decodedToken
    })
    }catch(err){
        res.status(404).json({
            status: 'Failure',
            message:err.message
        })
    }
})

app.listen(PORT, () => {
    console.log(`Server is listening at ${PORT}`)
})