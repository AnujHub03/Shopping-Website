import User from "../schema/NewUser.js";
import bcrypt from 'bcrypt';
import env from 'dotenv'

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
