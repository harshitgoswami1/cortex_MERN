import jwt from 'jsonwebtoken';
import userModel from '../models/user.model.js';


export async function authUser(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            success: false,
            message: 'Unauthorized',
        });
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId);
        if(!user){
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        req.user = user;
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}