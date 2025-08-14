const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const {passwordUpdated} = require("../mail/template/passwordUpdate");

// reset password token
exports.resetPasswordToken = async (req, res) => {
    try {
        const email = req.body.email;

        const user = await User.findOne({email : email});
        if(!user){
            return res.status(401).json({
                success : false,
                message : 'your email is not registered with us'
            });
        }

        // generating token
        const token  = crypto.randomUUID();

        // update user by adding token and expiration time
        const updatedDetails = await User.findOneAndUpdate(
                                            {email : email},
                                            {
                                                token : token,
                                                resetPasswordExpires:Date.now()+ 5*60*1000,
                                            },
                                            {new : true});

        // creating URL
        const url = `http://localhost:3000/update-password/${token}`;

        // send mail containing the url
        await mailSender(email, "Password reset link", passwordUpdated(url));
        return res.json({
            success: true,
            message:'mail sent successfully, for reseting paasword',
        });
    } 
    
    catch (error) {
        console.log(error);
        return res.json(500).json({
            success:false,
            message:'somthing went wrong',
        });
    }
}

// reset password
exports.resetPassword = async(req, res)=> {
    try {
        const {password, confirmPassword, token} = req.body;

        if(password !== confirmPassword){
            return res.json({
                success:false,
                message:'Password not matched',
            });
        }

        // get user details from db by using token
        const userDetails = await User.findOne({token:token});

        // if no entry - invalid token ||expired
        if(!userDetails){
            return res.json({
                success:false,
                message:'Token is invalid',
            });
        }

        // checking token time
        if(userDetails.resetPasswordExpires < Date.now()){
            return res.json({
                success:false,
                message:'token is expired, please generate your token',
            });
        }

        // hashed password
        const hashedPassword = await bcrypt.hash(password, 10);

        // update password
        await User.findOneAndUpdate(
                        {token:token},
                        {password : hashedPassword},
                        {new : true}
        );

        return res.status(200).json({
            success:true,
            message : 'Password reset Successfully',
        });       
    } 
    
    catch (error) {
        console.log(error);
        return res.status(401).json({
            success:false,
            message:'password not reset please try again later',
        });
    }
}