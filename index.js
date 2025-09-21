const express = require('express')
const bodyParser = require('body-parser')
const dotenv = require('dotenv').config()
const cors = require('cors')
const multer = require('multer')
const upload = multer({ dest: 'uploads/' })
const ejs = require('ejs')
const path = require('path')


const customerRoute = require('./routes/Foodapp/customer/customerRoute')
const RiderRoute = require('./routes/Foodapp/riders/riderRoute')
const Db = require('./Database/Connection')

const app = express()
const PORT = process.env.PORT_NUMBER || 8000

/** Thrid-Party Middleware **/

if (process.env.WHITE_LISTING_CORS == 'true') {

    var whitelist = ['http://example1.com', 'http://example2.com', 'http://localhost:3000']

    var corsOptions = {

        origin:  (origin, callback) => {
          
            if (whitelist.indexOf(origin) !== -1 || !origin) {
                callback(null, true)
            } else {
                callback(new Error('Not allowed by CORS'))
            }
        }

    }
}
else {
    app.use(cors())
}

app.use(bodyParser.json())

/** custom-middle-ware **/
app.use((req, res, next) => {
    req.body.loginTime = new Date()
    next()
})

app.set('view engine', 'ejs');
 app.use(express.static('views'));

app.set('views', path.join(__dirname, 'views'));




/** Routing **/
app.use('/swiggy/customer/', cors(corsOptions), customerRoute)
app.use('/swiggy/riders/',cors(corsOptions),RiderRoute)

/* PAGE NOT FOUND  */
app.use((req,res,next)=>{

    let response = {
        statusCode : 404,
        ErrorMessage : "PAGE NOT FOUND"
    }
    res.send(response)
})

app.listen(PORT, () => console.log(`your port number is ${PORT}`))
