const express =  require('express');
const { addCategory, getAllCategory, findCategoryById, removeCategoryById, updateCategoryById } = require('../controller/category.controller');
const categoryRouter = express.Router();


categoryRouter.route('/')
    .post(addCategory)
    .get(getAllcategory)
categoryRouter.route('/:id')
    .get(findcategoryById)
    .delete(removeCategoryById)
    .patch(updateCategoryById)


module.exports = categoryRouter;