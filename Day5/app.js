const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()
const app = express()
const UserRouter = require('./router/UserRouter')
const ProductRouter = require('./router/ProductRouter')

const {PORT, DB_USER, DB_PASSWORD} = process.env
const dbUrl = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@cluster0.cojdbyc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

mongoose.connect(dbUrl).then(()=>{
    console.log('Connection successful')
}).catch(err => console.log(err))

app.use(express.json()) //Express Will understanding json Object

app.use('/api/user', UserRouter)
app.use('/api/product', ProductRouter)

app.get('/search', (req, res)=> {
    console.log(req.query)
    res.status(200).json({
        status: "success",
        message: req.query
    })
})

app.use((req, res) => {
    res.status(404).json({  
        status: 'Failure',
        message: '404 Page Notfound'
    })
})

app.listen(PORT, ()=> {
    console.log(`Server is running at this port ${PORT}`)
})