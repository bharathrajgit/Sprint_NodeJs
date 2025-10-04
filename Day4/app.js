const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const app = express()
app.use(express.json()) //Express Will understanding json Object
dotenv.config()

const {PORT, DB_USER, DB_PASSWORD} = process.env
const UserModel = require('./UserModel')
const ProductModel = require('./ProductModel')

const {getAllFactory, getByIdFactory, createFactory, deleteByIdFactory} = require('./utility/crudFactory')

const dbUrl = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@cluster0.cojdbyc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

mongoose.connect(dbUrl).then(()=>{
    console.log('Connection successful')
}).catch(err => console.log(err))


/*****Middleware Function*******/
const CheckInput = (req, res, next) => {
    if(req.method === 'POST' || req.method === 'PATCH'){
        const userDetails = req.body
        const isEmpty = userDetails && typeof userDetails === 'object' && Object.keys(userDetails).length === 0;
        if(isEmpty == undefined){
            res.status(404).json({
                status: 'Failure',
                message: 'User Details Not Found'
            })
        }else{
            next()
        }
    }else {
        next()
    }
}

/************Controller Function*************/
/*************User**************/
const createUserHandler = createFactory(UserModel)
const getAllUserHandler = getAllFactory(UserModel)
const getUserById = getByIdFactory(UserModel)
const deleteUserById = deleteByIdFactory(UserModel)

/************Product*************/
const createProductHandler = createFactory(UserModel)
const getAllProductHandler = getAllFactory(UserModel)
const getProductById = getByIdFactory(UserModel)
const deleteProductById = deleteByIdFactory(UserModel)
 
/**********API'S**********/
/***********.users API**************/
// Get user details by user Id
app.get('/api/user/:elementId', getUserById)

// To Create a user data
app.post('/api/user', CheckInput, createUserHandler)

// Get all user details
app.get('/api/user', getAllUserHandler)

//Update the user details by user Id
app.patch('/api/user/:elementId', (req, res) => { 
    const {userId} = req.params
    const updateUserDetails = req.body

    const userDetails = getUserDetails(userId)
    if(userDetails === undefined){
            throw new Error(`User with ${userId} Not Found`)
    }else {
        const updateDetails = userDataStore.map(eachData => {
            if (eachData.id == userId) {
                return {id: eachData.id, ...updateUserDetails }; 
            } else {
                return eachData; 
            }
        });
        const strUserStore = JSON.stringify(updateDetails)
        fs.writeFileSync('./dev-data.json',strUserStore)
        res.status(200).json({
            status: 'Success',
            message: 'I am from patch method'
        })
    }
})

//Delete the user details by user Id
app.delete('/api/user/delete/:elementId', deleteUserById)


/***********Product API***************/
//Insert New Product 
app.post('/api/product', createProductHandler)

//Get Product List
app.get('/api/product', getAllProductHandler)

//Get Product Details By Id 
app.get('/api/product/:elementId', getProductById)

//Delete Product Details by id
app.delete('/api/product/delete/:elementId', deleteProductById)


app.use((req, res)=> {
    res.status(404).json({
        status: 'Failure',
        message: '404 Page Notfound'
    })
})

app.listen(PORT, ()=> {
    console.log(`Server is running at this port ${PORT}`)
})