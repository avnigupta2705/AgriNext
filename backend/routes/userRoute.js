import express from 'express';
import { loginUser, registerUser, adminLogin } from '../controllers/userController.js';
import googleLogin from '../middleware/googleLogin.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin', adminLogin);
userRouter.post('/google-login', googleLogin);

export default userRouter;
