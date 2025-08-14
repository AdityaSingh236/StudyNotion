const Jwt = require("jsonwebtoken");
require ("dotenv").config();
const User = require("../models/User");

// auth 
exports.auth = async(req, res, next)=> {
    try{
        // extract token
        const token = req.cookies.token || 
                      req.body.token || 
                      req.header("Authorization").replace("Bearer ", "");

        //checking token are exist or not
        if(!token){
            return res.status(401).json({
                success : false,
                message : 'token is missing',
            });
        }
        try{
            const decode = Jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);
            req.user = decode;
        }
        catch(err){
            return res.status(401).json({
                success:false,
                message:'token is invalid',
            }); 
        }
        next();
    }

    catch(error){
        return res.status(401).json({
            success:false,
            message:'somthing went wrong while validating the token',
        });
    }
}

// isStudent
exports.isStudent = async (req, res, next)=> {
    try{
        if(req.user.accountType !== "Student"){
            return res.status(400).json({
                success:false,
                message:'this is protected route for student only',
            });
        }
        next();
    }

    catch(error){
        return res.status(500).json({
            success:false,
            message: 'User role cannot be verified',
        });
    }
}

// isInstructor 
exports.isInstructor = async (req, res, next)=> {
    try{
        if(req.user.accountType !== "Instructor"){
            return res.status(400).json({
                success:false,
                message:'this is protected route for instructor only',
            });
        }
        next();
    }

    catch(error){
        return res.status(500).json({
            success:false,
            message: 'User role cannot be verified',
        });
    }
}

// isAdmin
exports.isAdmin = async (req, res, next)=> {
    try{
        if(req.user.accountType !== "Admin"){
            return res.status(400).json({
                success:false,
                message:'this is protected route for Admin only',
            });
        }
        next();
    }

    catch(error){
        return res.status(500).json({
            success:false,
            message: 'User role cannot be verified',
        });
    }
}