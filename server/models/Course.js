const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
    courseName : {
        type : String,
        trim : true,
    }, 

    courseDescription : {
        type : String,
        require : true,
        trim : true,
    },

    instructor : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        require : true,
    },

    whatYouWillLearn : {
        type : String,
    },

    courseContent : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Section",
        }
    ],

    ratingAndReview : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "RatingAndReview",
        }
    ],

    price : {
        type : String,
    },

    thumbnail : {
        type : String,
    },

    Category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
    },

    tag: {
        type : String,
        require: true,
    },

    studentsEnrolled : [{
        type : mongoose.Schema.Types.ObjectId,
        require : true,
        ref : "User",
    }],

    instructions : {
        type : [String],
    },

    status:{
        type : String,
        enum : ["Draft", "Published"],
    },

    createdAt:{
        type:Date, 
        default:Date.now
    },
});

module.exports = mongoose.model("Course", CourseSchema);
