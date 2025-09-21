const mongoose = require('mongoose')

const zonalSchema = new mongoose.Schema({
    zonalName: {
        type :String
    },
    zonalList : {
        type :[Object]
    }
})

const zonalModel = new mongoose.model("Zonal",zonalSchema)
module.exports = zonalModel