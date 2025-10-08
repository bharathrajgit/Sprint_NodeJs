const ProductModel = require('../model/ProductModel')
const {getAllFactory, getByIdFactory, createFactory, deleteByIdFactory} = require('../utility/crudFactory')

const createProductHandler = createFactory(ProductModel)
const getAllProductHandler = getAllFactory(ProductModel)
const getProductById = getByIdFactory(ProductModel)
const deleteProductById = deleteByIdFactory(ProductModel)

module.exports = {createProductHandler, getAllProductHandler, getProductById, deleteProductById}