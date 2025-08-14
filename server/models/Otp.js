const mongoose = require("mongoose");
const mailSender = require("../utils/mailSender");
const otpTemplate = require("../mail/template/emailVerificationTemplate");

const OtpSchema = new mongoose.Schema({
    email : {
        type : String,
        require : true,
    },

    otp : {
        type : String,
        require : true,
    },

    createdAt : {
        type : Date,
        default : Date.now(),
        expires : 5*60,
    }
})

async function sendVerificationEmail (email, otp){
    try{
        const mailResponse = await mailSender(email, "Verification email from StudyNotion", otpTemplate(otp));
        console.log("Email send successfully: ", mailResponse);
    }

    catch(error){
        console.log("error occured while sending email: ", error);
        throw error;
    }
}

OtpSchema.pre("save", async function (next){
    await sendVerificationEmail (this.email, this.otp);
    next();
})

module.exports = mongoose.model ("OTP", OtpSchema);