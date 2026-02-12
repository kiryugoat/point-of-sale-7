const express = require('express');
const { addUser } = require('../controller/user.controller');
const userRouter = express.Router();

userRouter.route('/')
    .post(addUser)

module.exports = userRouter;
