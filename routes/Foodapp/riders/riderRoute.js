const express = require('express')
const Router = express.Router()
const { register,getParticularRecord } = require('../../../controller/FoodApp/riders/riders.controller')



 Router.post('/register', register)
 Router.post("/searchPerson",getParticularRecord)




module.exports = Router

