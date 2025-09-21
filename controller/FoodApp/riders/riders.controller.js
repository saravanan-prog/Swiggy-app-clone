
const riderModel = require('../../../Database/models/riders.model')
const zonalModel = require('../../../Database/models/zonal.model')

exports.register = async (req, res) => {

    try {
        const {
            riderName,
            riderAge,
            riderMobileNumber,
            riderEmail,

        } = req.body

    
        let record = await riderModel.create(

           [
            {
                "riderName": riderName,
                "riderAge": riderAge,
                "riderMobileNumber": riderMobileNumber,
                "riderEmail": riderEmail,
                "zonal": "678b8ae4282ddf3df9a5ff6d"
            },
          ]
        )
        res.send(record)
    }
    catch(error){
        throw error.message
    }

  
}

exports.getParticularRecord = async (req,res) => {

    try {
        
        let {email,name} = req.body
        let user = await riderModel
                         .populate('zonal')
                         .where('riderEmail')
                         .equals(email)
                             
                         
        console.log("user====>",user)
                         
        //let zonalData = await zonalModel.find()

        res.send(user)

    }
    catch(e){
        throw e.message
    }

}