import userModel from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import {sendEmail} from '../services/mail.service.js';
import bcrypt from 'bcryptjs';

export async function register(req, res) {
    const { username, email, password } = req.body;

    try {
        const existingUser = await userModel.findOne({
            $or: [{ email }, { username }],
        });

        if (existingUser) {
            const field = existingUser.email === email ? 'email' : 'username';
            return res.status(409).json({
                success: false,
                message: `User with this ${field} already exists`,
            });
        }

        const user = await userModel.create({ username, email, password });

        // Verification URL
        const verifyToken =
            jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
                expiresIn: '7d',
            });

        const verifyURL = `http://localhost:3000/api/auth/verify-email?token=${verifyToken}`;

        await sendEmail(
            user.email,
            "Verify Your Email",

            `
            <h1>Welcome ${username}</h1>

            <p>Please click below to verify:</p>

            <a href="${verifyURL}">
                Verify Email
            </a>
            `,

            "Verify your email"
        );
        


        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
            expiresIn: '7d',
        });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.log('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

export async function verifyEmail(req,res){
    const {token} = req.query;
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const user = await userModel.findById(decoded.userId);
    if(!user){
        return res.status(404).json({
            success: false,
            message: 'User not found',
        });
    }
    user.verified = true;
    await user.save();
    await sendEmail(
        user.email,
        "Email Verified",
        `<h1>Email Verified Successfully</h1>`,
        `Email Verified Successfully`
    );
    res.send("Email Verified Successfully");
}

export async function login(req,res){
    const {email,password} = req.body;
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(404).json({
            success: false,
            message: 'User not found',
        });
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({
            success: false,
            message: 'Invalid credentials',
        });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).json({
        success: true,
        message: 'User logged in successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        },
    });
}

export async function getMe(req,res){
    const user = await userModel.findById(req.user._id).select('-password');
    res.status(200).json({
        success: true,
        user,
    });
}
