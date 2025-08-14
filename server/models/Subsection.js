const mongoose = require("mongoose");

const subSectionSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    timeDuration: {
        type: String,
    },
    videoUrl: {
        type: String,
    },
    description: {
        type: String,
    },
    section: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Section'
    }
});

module.exports = mongoose.model("Subsection", subSectionSchema);
