import express from "express";
import { registerUser,loginUser ,CheckAuth , userdata ,logoutUser ,updateUserAddress} from "../controller/user.controller.js";
import checkuser from "../middleware/verifyUser.js";


const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/verify',checkuser, CheckAuth);
router.get('/fetchUser',checkuser,userdata);
router.post('/logoutUser',logoutUser);
router.patch('/address',updateUserAddress);
    
export default router;