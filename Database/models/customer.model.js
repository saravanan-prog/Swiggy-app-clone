const mongoose = require('mongoose')


const customerSchema = new mongoose.Schema( 
     {
       name : String,
       age  : Number,
       dob  : Date,
       email  : String,
       mobilenumber : Number,
       createAt : Date,
       updatedAt  : Date
     }
)

const customermodel = mongoose.model("customer", customerSchema);
module.exports = customermodel