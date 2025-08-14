const User = require ("../models/User");
const Otp = require("../models/Otp");
const Profile = require("../models/Profile");
const otpGenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require ("dotenv").config();

// send otp
exports.sendOTP = async (req, res)=> {
    try{
        const {email} = req.body;

        const checkUserPresent = await User.findOne({email});

        if(checkUserPresent){
            return res.status(401).json({
                success : false,
                message : 'User alreay registered',
            });
        }

        var otp = otpGenerator.generate(6, {
            upperCaseAlphabets : false,
            lowerCaseAlphabets : false,
            specialChars : false,
        });
        console.log("OTP genereted ", otp);

        // for checking unique OTP
        const result =await Otp.findOne({otp : otp});

        while(result){
            otp = otpGenerator(6, {
            upperCaseAlphabets : false,
            lowerCaseAlphabets : false,
            specialChars : false,
            });
            result =await Otp.findOne({otp : otp});
        }

        const otpPayload = {email, otp};
        // create entry in DB

        const otpBody = await Otp.create(otpPayload);
        console.log(otpBody);
        res.status(200).json({
            success:true,
            message:'OTP send successfully',
            otp,
        })
    }  
    catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message : error.message,
        })
    }
}

// signUP
exports.signUP = async (req, res) => {
    try {
        const { firstName, lastName, email, password, confirmPassword, accountType, contactNumber, otp } = req.body;

        // Check if all required fields are provided
        if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
            return res.status(403).json({
                success: false,
                message: 'All fields are required',
            });
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Passwords do not match',
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already registered',
            });
        }

        // Find the most recent OTP
        const recentOtp = await Otp.find({ email }).sort({ createdAt: -1 }).limit(1);
        if (recentOtp.length === 0 || otp !== recentOtp[0].otp) {
            return res.status(400).json({
                success: false,
                message: 'Invalid OTP',
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create additional profile details
        const profileDetails = await Profile.create({
            gender: req.body.gender || null,
            dateOfBirth: req.body.dateOfBirth || null,
            about: req.body.about || null,
            contactNumber: req.body.contactNumber || null,
        });

        // Create user in the database
        const user = await User.create({
            firstName,
            lastName,
            email,
            contactNumber,
            password: hashedPassword,
            accountType,
            additionalDetails: profileDetails._id,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        });

        return res.status(200).json({
            success: true,
            message: 'User registered successfully',
            user,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to register user, please try again',
        });
    }
};

// login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(403).json({
                success: false,
                message: 'All fields are required',
            });
        }

        // Find user if exists
        const user = await User.findOne({ email }).populate("additionalDetails");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User is not registered, please signup",
            });
        }

        // Compare password and create JWT
        if (await bcrypt.compare(password, user.password)) {
            const payload = {
                email: user.email,
                id: user._id,
                accountType: user.accountType,
            }

            // Creating JWT token
            const token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "2h",
            });

            // Set user token
            user.token = token;
            user.password = undefined;

            // Set cookie options
            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // Expiry time in milliseconds
                httpOnly: true,
            }

            // Generate cookie and send response
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: 'Logged in',
            });
        } else {
            return res.status(401).json({
                success: false,
                message: 'Password is incorrect',
            });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Login failed, try again',
        });
    }
}


// changePassword
exports.changePassword = async (req, res) => {
    try {
        const { email, oldPassword, newPassword, confirmNewPassword } = req.body;

        // Check if all required fields are provided
        if (!email || !oldPassword || !newPassword || !confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            });
        }

        // Check if new passwords match
        if (newPassword !== confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: 'New passwords do not match',
            });
        }

        // Find user by email
        const user = await User.findOne({ email });

        // If user not found
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Check if old password is correct
        const isPasswordValid = await bcrypt.compare(oldPassword, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Old password is incorrect',
            });
        }

        // Hash the new password
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);

        // Update user's password
        await User.findOneAndUpdate({ email }, { password: hashedNewPassword });

        return res.status(200).json({
            success: true,
            message: 'Password changed successfully',
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to change password, please try again',
        });
    }
}

