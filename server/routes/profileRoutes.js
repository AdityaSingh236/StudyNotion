const express = require ("express");
const router = express.Router();

const {auth, isInstructor} = require("../middlewares/auth");
const {updateProfile, deleteAccount, getAllUserDetails, 
            updateDisplayPicture, getEnrolledCourses, instructorDashboard} = require("../controllers/Profile");

router.put("/updateProfile", auth, updateProfile);
router.delete("/deleteAccount", auth, deleteAccount);
router.get("/getAllUserDetails", auth, getAllUserDetails);
router.put("/updateDisplayPicture", auth, updateDisplayPicture);
router.get("/getEnrolledCourses", auth, getEnrolledCourses);
router.get("/instructorDashboard", auth, isInstructor, instructorDashboard);
module.exports = router;