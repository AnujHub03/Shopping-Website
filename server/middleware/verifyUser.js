import env from "dotenv";
import jwt from 'jsonwebtoken'

env.config();

function checkuser(req,res,next){
   const token= req.cookies.usertoken ;
   if(!token){
    res.json("login first")
    return;
   }
    const validToken=jwt.verify(token,process.env.jwtSecretkey)
    if(validToken){
        req.user = validToken;
        next()
    }
}
export default checkuser;