const express = require('express')
const Router = express.Router()

const { defaultPage,login,Regitster,RecommendedList,Dashboard } = require('../../../controller/FoodApp/customer/customer.controller')

const {tokenCheckingPoint} = require('../../../helper/lib/JwtFunction')


Router.get("/", defaultPage)
Router.post('/login', login)
Router.post('/register', Regitster)
Router.get('/recommended',RecommendedList)
Router.get('/dashboard', tokenCheckingPoint, Dashboard)


module.exports = Router