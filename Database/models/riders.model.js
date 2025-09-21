const mongoose = require('mongoose')
// const zonalModel = require('./zonal.model')


const zonalSchema = new mongoose.Schema({
    zonalName: {
        type :String
    },
    zonalList : {
        type :[Object]
    }
})

const zonalModel = new mongoose.model("zonalModel",zonalSchema)



const RiderSchema = new mongoose.Schema({

    riderName: {
        type     : String,
        required : true
    },
    riderAge : {
        type     : Number,
        required : false,
        min : 20,
        max : 50
    },
    riderMobileNumber:{
        type : Number,
        required : false
    },
    riderEmail:{
        type : String,
        required : true,
        lowercase:true
    },
    zonal:{
       type : mongoose.SchemaTypes.ObjectId,
       ref : "zonalModel"
    },
    createdAt: {
        type : Date,
        immutable:true,
        default : () => Date.now()

    },
    updatedAt : {
        type:Date,
        immutable:false,
        default : () => Date.now()

    }
})  



const RiderModel = new mongoose.model("Riders",RiderSchema)

module.exports = RiderModel