const mongoose = require('mongoose')

const ProductSchemaRule = {
    name: {
        type: String,
        required: [true, "Kindly Pass the name"],
        unique: [true, "Product name should be unique"],
        maxlength: [40, "Your Product name length is more than 40 Characters"]
    },
    price: {
        type: Number,
        required: [true, "Kindly pass the price"],
        validate: {
            validator: function(){
                return this.price > 0;
            },
            message: "Price can't be negative"
        },
    },
    categories: {
        type: String,
        required: true,
    },
    productImages: {
        type: [String]
    },
    averageRating: Number,
    discountedPrice: {
        type: Number,
        validate: {
            validator: function(){
                return this.discountedPrice < this.price;
            },
            message: "Discount must be less than actual price"
        }
    }
}

const productShema = new mongoose.Schema(ProductSchemaRule)

const ProductModel = mongoose.model('ProductModel', productShema)

module.exports = ProductModel