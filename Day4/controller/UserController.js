const UserModel = require('../model/UserModel')
const {getAllFactory, getByIdFactory, createFactory, deleteByIdFactory} = require('../utility/crudFactory')

const createUserHandler = createFactory(UserModel)
const getAllUserHandler = getAllFactory(UserModel)
const getUserById = getByIdFactory(UserModel)
const deleteUserById = deleteByIdFactory(UserModel)

module.exports = {createUserHandler, getAllUserHandler, getUserById, deleteUserById}