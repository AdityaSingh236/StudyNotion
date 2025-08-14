const ratingAndReview = require("../models/RatingAndReview")
const Course = require("../models/Course");
const { default: mongoose } = require("mongoose");

// create rating
exports.createRating = async(req, res)=>{
    try {
        const userId = req.user.id;
        const {rating, review, courseId} = req.body;

        // check user is enrolled or not for the particular course
        const courseDeteails = await Course.findOne({_id:courseId, studentsEnrolled:userId});

        if(!courseDeteails){
            return res.status(404).json({
                success:false,
                message : 'Student is not enrolled in the course',
            });
        }

        // check if user is already reviewed the course
        const alreadyReviewed = await ratingAndReview.findOne(
            {
                user:userId,
                course:courseId,
            }
        );

        if(alreadyReviewed){
            return res.status(403).json({
                success : false,
                message: 'Course is already reviewed by the user',
            });
        }

        // create rating and review
        const ratingReview = await ratingAndReview.create({
            rating,
            review,
            course:courseId,
            user:userId,
        });

        // update
        const updatedCourseDetails = await Course.findByIdAndUpdate
            ({_id:courseId},{
                $push:{ratingAndReview:ratingReview._id,}
            }, {new:true});
            console.log(updatedCourseDetails);

            return res.status(200).json({
                success:true,
                message:'Rating and review are created successfully',
                ratingReview,
            });
    } 
    
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}

// get average rating
exports.getAverageRating = async(req, res)=> {
    try {
        const courseId = req.body.courseId;

        const result = await ratingAndReview.aggregate([
            {
                $match:{course:mongoose.Types.ObjectId(courseId)},
            },
            {
                $group: {
                    _id:null,
                    averageRating:{$avg:"$rating"},
                }
            }
        ])

        // return rating
        if(result.length > 0){
            return res.status(200).json({
                success:true,
                averageRating : result[0].averageRating,
            })
        }

        // if no rating exist
        return res.status(200).json({
            success:true,
            message:'Average rating is 0, no rating given till now',
            averageRating:0,
        })
    } 
    
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}

// get all rating and review
exports.getAllRating = async(req, res) => {
    try {
        const allReviews = await ratingAndReview.find({})
            .sort({rating:"desc"})
            .populate({
                path:"user",
                select:"firstName lastName email image"
            })
            .populate({
                path:"course",
                select:"courseName",
            })
            .exec();
        
        return res.status(200).json({
            success:true,
            message:"All reviews fetched successfully",
            data:allReviews,
        });
    }
    
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}