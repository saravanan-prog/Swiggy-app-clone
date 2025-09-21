const mongoose = require('mongoose')

const DBConnection = async () => {

    let Dburl = process.env.LOCALDBURL

    try {
       let connection = await  mongoose.connect(Dburl)
       console.log("DB connected ....")
        
    }
    catch(e){

        throw e.message
    }
       

}

DBConnection()