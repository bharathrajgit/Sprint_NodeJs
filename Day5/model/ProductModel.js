const mongoose = require('mongoose');

const NewProductSchemaRule = {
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
        type: [String],
        required: true,
    },
    productImages: {
        type: [String]
    },
    averageRating: Number,
    discount: {
        type: Number,
        validate: {
            validator: function(){
                return this.discount < this.price;
            },
            message: "Discount must be less than actual price"
        }
    },
    description: {
        type: String,
        required: [true, "Kindly Add description"],
        maxlength: [2000, "Description can't be bigger than 2000 characters"],
    },
    stock_quantity: {
        type: Number,
        required: [true, "You should enter stock of the product should atleast 0"],
        validate: function(){
            return this.stock_quantity >= 0
        }
    },
    brand: {
        type: String,
        required: [true, "Please enter the Brand Name"]
    }
}

const validCategories = ["Electronics", "Audio", "Clothing", "Accessories"]

const ProductShema = new mongoose.Schema(NewProductSchemaRule)

ProductShema.pre("save", function(next){
    const product = this
    
    const invalidCategoryArr = product.categories.filter((category) => {
        return !validCategories.includes(category)
    })

    if(invalidCategoryArr.length > 0){
        const err = new Error("Product from this categories are not allowed to be 'sold'")
        return next(err)
    } else{
        return next()   
    }
})

const ProductModel = mongoose.model('NewProductModel', ProductShema)

module.exports = ProductModel