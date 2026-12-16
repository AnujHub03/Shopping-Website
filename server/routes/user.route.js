import express from "express";
import { registerUser,loginUser ,CheckAuth , userdata ,logoutUser } from "../controllers/user.controller.js";
import checkuser from "../middleware/verifyUser.js";


const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/verify',checkuser, CheckAuth);
router.get('/fetchUser',checkuser,userdata);
router.post('/logoutUser',logoutUser);
    
export default router;