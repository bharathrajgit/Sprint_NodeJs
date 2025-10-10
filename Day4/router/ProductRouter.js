const express = require('express')
const ProductRouter = express.Router()
const {createProductHandler, getAllProductHandler, getProductById, deleteProductById} = require('../controller/ProductController')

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

ProductRouter.post('/', createProductHandler)
ProductRouter.get('/', getAllProductHandler)
ProductRouter.get('/:elementId', getProductById)
ProductRouter.delete('/:elementId', deleteProductById)

module.exports = ProductRouter