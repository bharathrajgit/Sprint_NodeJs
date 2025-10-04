const mongoose = require('mongoose')

const userSchemaRule = {
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true,
        minLength: 8
    },
    confirmPassword: {
        type: String,
        required: true,
        minLength: 8,
        validate: function(){
            return this.password == this.confirmPassword
        }
    },
    currentDate: {
        type: Date,
        default: Date.now()
    }
}

const userShema = new mongoose.Schema(userSchemaRule)

const UserModel = mongoose.model('UserModel', userShema)

module.exports = UserModel