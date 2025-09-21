
const jwt = require('jsonwebtoken')


exports.tokenGenerate = (payload,seceretKey,expireTime) => {

    const token = jwt.sign(payload,seceretKey,expireTime)
    return token

}

const tokenVerify = (token,seceretKey) => {

    const jwtVerification = jwt.verify(token,seceretKey)
    return jwtVerification
}

exports.tokenCheckingPoint = (req,res,next) => {
    try{
        const getToken = req.headers['authorization'].split(' ')[1]
         if(getToken != undefined){
            tokenVerify(getToken,process.env.APP_SEC_KEY)
            next()
        }
        else {
            res.send("Token is Must")
        }
    }
    catch(e){
        throw e.message
    }
   
}
