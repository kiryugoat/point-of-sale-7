const mongoose = require('mongoose');
const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        require: [true, 'category name is required !!!']

    },
    note:{
        type: String,
        require: false
    }
},{timestamps: true})

const Category = mongoose.model('Category',categorySchema);
module.exports = Category;