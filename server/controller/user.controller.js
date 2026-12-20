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

// Check Auth
export const CheckAuth = async (req, res) => {
  try {
    const userId = req.user?.data?.id || req.user?.id || req.user?._id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const dbUser = await User.findById(userId).select("-password");
    if (!dbUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({
      id: dbUser._id,
      name: dbUser.name,
      email: dbUser.email,
      phone: dbUser.phone || "",
      address: dbUser.address || null,
      role: dbUser.role,
    });
  } catch (error) {
    console.error("CheckAuth error:", error);
    return res.status(500).json({ message: "Auth check failed" });
  }
};

// Get User Data
export const userdata= async (req,res)=>{
    try{
        const dbdata= await User.find();
        res.send(dbdata);
        console.log(dbdata)
    }
    catch(e){
        console.log(e);
    }
}

// Logout User
export const logoutUser = async (req, res) => {
    try {
        // Clear the JWT token cookie with matching configuration options
        res.clearCookie("usertoken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "strict", // Match whatever you used when setting the cookie
        });

        return res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.error("Logout error:", error);
        return res.status(500).json({ message: "Server error during logout" });
    }
};
export const registerproduct = async (req, res) => {
    try {
        // Clear the JWT token cookie with matching configuration options
       

        return res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.error("Logout error:", error);
        return res.status(500).json({ message: "Server error during logout" });
    }
};
export const updateUserAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id || req.body.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized user." });
    }

    const { fullName, phone, addressLine1, city, state, pincode } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          ...(phone !== undefined && { phone: phone.trim() }),
          address: {
            fullName: fullName?.trim() ?? "",
            phone: phone?.trim() ?? "",
            addressLine1: addressLine1?.trim() ?? "",
            city: city?.trim() ?? "",
            state: state?.trim() ?? "",
            pincode: pincode?.trim() ?? "",
          },
        },
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found." });
    }

    res.json({ message: "Address updated", user: updatedUser });
  } catch (error) {
    console.error("updateUserAddress error:", error);
    res.status(500).json({ message: "Failed to update address." });
  }
};
