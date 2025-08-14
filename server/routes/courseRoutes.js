const express = require("express");
const router = express.Router();

//handler function
const {createCourse, getAllCourses, getCourseDetails, editCourse, 
    getFullCourseDetails, deleteCourse, getInstructorCourses} 
    = require("../controllers/Course");

const {createCategory, showAllCategory, categoryPageDetails} = require("../controllers/Category");

const {createRating, getAverageRating, getAllRating} = require("../controllers/ratingAndReview");

const {createSection, updateSection, deleteSection} = require("../controllers/Section");

const {createSubSection, updateSubSection, deleteSubSection} = require("../controllers/Subsection");

const {auth, isAdmin, isInstructor, isStudent} = require("../middlewares/auth");

const {updateCourseProgress} = require("../controllers/courseProgress");

//routes for courses
router.post("/createCourse", auth, isInstructor, createCourse);
router.get ("/getAllCourses", getAllCourses);
router.post ("/getCourseDetails", getCourseDetails);
router.post("/editCourse", auth, isInstructor, editCourse)
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses)
router.delete("/deleteCourse", deleteCourse)
router.post("/getFullCourseDetails", auth, getFullCourseDetails)

// routes for category
router.post("/createCategory", auth, isAdmin, createCategory);
router.get("/showAllCategories", showAllCategory);
router.post("/categoryPageDetails", categoryPageDetails);

// routes for rating and reviews
router.post("/createRating", auth, isStudent, createRating);
router.get("/getAverageRating", getAverageRating);
router.get ("/getAllRating", getAllRating);

// routes for section
router.post("/createSection", auth, isInstructor, createSection);
router.post("/updateSection", auth, isInstructor, updateSection);
router.post("/deleteSection", auth, isInstructor, deleteSection);

// routes for subSection
router.post("/createSubSection", auth, isInstructor, createSubSection);
router.post("/updateSubsection", auth, isInstructor, updateSubSection);
router.post("/deleteSubSection", auth, isInstructor, deleteSubSection);

// routes for course Progress
router.post("/updateCourseProgress", auth, isStudent, updateCourseProgress);

module.exports = router;