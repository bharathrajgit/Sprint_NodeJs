const express = require('express')
const dotenv = require('dotenv')
dotenv.config()

const app = express()
const cookieParser = require('cookie-parser')

const {PORT} = process.env

app.use(cookieParser())

app.get('/', (req, res) => {
    res.cookie("prevPage", "home", {
        maxAge: 100000, 
        httpOnly: true
    })
    res.status(200).json({
        message: 'Thanks for the visit'
    })
})

app.get('/products', (req, res) => {
    console.log(req.cookies)
    let msgStr = ""
    if(req.cookies.prevPage){
        msgStr = `You have already visited the ${req.cookies.prevPage}`
    }
    res.status(200).json({
        message: `Thank you for accessing the product route ${msgStr}`
    })
})

app.get('/clearCookies', (req, res) => {
    res.clearCookie('prevPage', {path: '/'})
    res.status(200).json({
        message: 'I have cleared cookie'
    })
})

app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`)
})                                                                                                              