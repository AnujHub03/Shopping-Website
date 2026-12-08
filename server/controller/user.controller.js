import User from "../schema/NewUser.js";
import bcrypt from 'bcrypt';
import env from 'dotenv'
import jwt from 'jsonwebtoken';

env.config();
// Register New
export const registerUser = async (req, res) => {
    console.log(req.body.adminkey)
    const existingUser = await User.findOne({ email:req.body.email });
    if (existingUser) {
        return res.status(400).json({ message: "Account with this email already exists." });
    }
    
    let assignedRole = 'user'; 
    
    
    if (req.body.role === 'admin') {
        const SECRET_KEY = process.env.ADMIN_SECRET_KEY ;
        
        if (req.body.adminkey === SECRET_KEY) {
            assignedRole = 'admin';
        } else {
            return res.status(403).json({ message: "Invalid Admin Secret Passcode. Try again !!!" });
        }
    }
    const encpass = await bcrypt.hash(req.body.password, 10);

    const user = new User({name: req.body.name, email:req.body.email , password: encpass , role:assignedRole});
    await user.save();
    res.send({ message: "User registered successfully" });
};

// login
export const loginUser = async (req,res)=>{
     try{
        console.log(req.body.email)
            const dbdata= await User.findOne({email:req.body.email})
            console.log("login data",dbdata);
            if(!dbdata){
                res.status(404).json("no account found");
                return;
            }
            const hashpass=dbdata.password;
            const check= await bcrypt.compare(req.body.password,hashpass);
            console.log("pass check",check);
            if(check==false){
                res.json('invalid password')
                return;
            }
            
            const token =jwt.sign({
                 data:{name:dbdata.name,id:dbdata._id,email:dbdata.email,role:dbdata.role}}
                 ,process.env.jwtSecretkey)

            res.cookie('usertoken',token)
             return res.status(200).json({ message: "Login successful" });
        }
        catch(e){
            console.log(e);
        }
}