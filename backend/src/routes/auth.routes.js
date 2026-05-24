import { Router } from 'express';
import { register,login, getMe,verifyEmail } from '../controllers/auth.controller.js';
import { registerValidation, validate, loginValidation } from '../validators/auth.validator.js';
import { authUser } from '../middlewares/auth.middleware.js';

const authRouter = Router();


/**
 * 
 */
authRouter.post('/register', registerValidation, validate, register);

/***
 * @description for verification of email
 * @route GET /api/auth/verifyemail
 */
authRouter.get('/verify-email',verifyEmail)

/**
 * @route 
 */
authRouter.post('/login',loginValidation,validate,login)

/**
 * 
 */
authRouter.get("/getme",authUser,getMe)



export default authRouter;