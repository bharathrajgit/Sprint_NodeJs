const getAllFactory = (ElementModel) => {
    return async(req, res) => {
        try{
            const elementDetails = await ElementModel.find()
            res.status(200).json({
                status: 'Success',
                message: elementDetails
            })   
        }catch(err){
            res.status(404).json({
                status: 'Failure',
                message: err.message
            })
        }    
    }
}

const createFactory = (ElementModel) => {
    return async(req, res) => {
        try{
            const elementDetails = req.body
            const element = await ElementModel.create(elementDetails)
            res.status(200).json({
                status: 'Success',
                message: `Added the ${element}`,
                element
            })
        }catch(err){
            res.status(500).json({
                status: 'Failure',
                message: err.message
            }) 
        }
    }
}

const getByIdFactory = (ElementModel) => {
    return async(req, res) => {
        const {elementId} = req.params
        try {
            const elementDetails = await ElementModel.findById(elementId)
            res.status(200).json({
                status: 'Success',
                message: elementDetails
            })
        }catch(err){
            res.status(404).json({
                status: 'Failure',
                message: err.message
            })
        }
    }
}

const deleteByIdFactory = (ElementModel) => {
    return async(req, res) => {
        const {elementId} = req.params
        try {
            const elementDetails = await ElementModel.findByIdAndDelete(elementId)
            if(elementDetails == null) {
                throw new Error(`Details with id:${elementId} is not found`)
            }
            res.status(200).json({
                status: 'Successfully deleted user details',
                message: elementDetails
            })
        }catch(err){
            res.status(404).json({
                status: 'Failure',
                message: err.message
            })
        }
    }
}

module.exports = {getAllFactory, getByIdFactory, createFactory, deleteByIdFactory}