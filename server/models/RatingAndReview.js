const mongoose = require ("mongoose");

const ratingAndReview = new mongoose.Schema ({

    user : {
        type : mongoose.Schema.Types.ObjectId,
        require : true,
        ref : "User",
    },

    rating : {
        type : Number,
        require : true,
    },

    review : {
        type : String,
        require : true,
    },

    course : {
        type : String,
        require : true
    }
})

module.exports = mongoose.model ("RatingAndReview", ratingAndReview)