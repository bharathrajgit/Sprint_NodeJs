const express = require('express')
const ProductRouter = express.Router()
const {createProductHandler, getProductById, deleteProductById} = require('../controller/ProductController')
const ProductModel = require('../model/ProductModel')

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

const getAllProductHandler = async(req, res) => {
    try{
        const query = req.query
        const selectQuery = query.select 
        const sortQuery = query.sort 

        let queryResProm = ProductModel.find()

        if(sortQuery){
            let order = sortQuery.split(" ")[1]
            let sortParam = sortQuery.split(" ")[0]
            if(order == 'inc'){
                queryResProm = queryResProm.sort(sortParam)          
            }else if(order == 'dec') {
                queryResProm = queryResProm.sort('-' + sortParam)
            }
            if(selectQuery){
                queryResProm = queryResProm.select(selectQuery)
            }
            const result = await queryResProm
            res.status(200).json({
                status: 'success',
                message: result
            })
        }
    }catch(err){
        res.status(500).json({
            status: 'failure',
            message: err.message
        })
    }
}

ProductRouter.post('/', CheckInput, createProductHandler)
ProductRouter.get('/', getAllProductHandler)
ProductRouter.get('/:elementId', getProductById)
ProductRouter.delete('/:elementId', deleteProductById)

module.exports = ProductRouter