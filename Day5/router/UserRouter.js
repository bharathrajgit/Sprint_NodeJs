const express = require('express')
const UserRouter = express.Router()
const {createUserHandler, getAllUserHandler, getUserById, deleteUserById} = require('../controller/UserController')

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

UserRouter.get('/:elementId', getUserById)
UserRouter.post('/', CheckInput, createUserHandler)
UserRouter.get('/', getAllUserHandler)
UserRouter.delete('/:elementId', deleteUserById)

module.exports = UserRouter