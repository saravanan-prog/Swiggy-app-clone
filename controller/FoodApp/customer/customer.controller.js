
const recommendedData = require('../../../helper/dummyData/recommeded.json')
const {tokenGenerate} = require('../../../helper/lib/JwtFunction')
const axios = require('axios')

const customerModel = require('../../../Database/models/customer.model')

exports.defaultPage = (req,res) => {

    try{
       res.render('demo',{name:'saravanan'})
    }
    catch(error){
        throw error.message
    }

}

exports.Regitster = async (req,res) => {

    try {

        let data = {
            name:'xxxx',
            age : 27
        }
        let result  =  customerModel.create(data)

        console.log("result====>",result)

        res.send("Registration api is processsing...")
    }
    catch(error){
        throw error.message
    }
}

exports.login = (req,res) => {

    try {
        const {username,password} = req.body
        
        if(username == 'support@swiggy.in' && password  == 'Test@123'){


            const token = tokenGenerate(
                req.body,
                process.env.APP_SEC_KEY,
                { expiresIn: '1h' }
            )

            let response = {
                responseState:200,
                responseMessage:'Success',
                response: "Authorized user",
                token:token
            }

                res.status(200).send(response)
            }
            else{
                
                let response = {
                    responseState:404,
                    responseMessage:'error',
                    response: "unAuthorized user"
                }

                res.status(404).send(response)
            }
    }
    catch(error) {
        throw error.message
    }
}

exports.RecommendedList = async (req,res) =>{

    try{

        let response = await axios.get("https://reqres.in/api/users?page=2")

        res.send(response.data.data)
    }   
    catch(e){
        throw e.message
    }

}

exports.Dashboard = (req,res) => {

    console.log('Dashboard api is processing....')

    res.send(req.headers)
}
