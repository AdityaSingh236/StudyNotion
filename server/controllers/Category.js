const { mongoose } = require("mongoose");
const Category = require("../models/Category");
const Course = require("../models/Course");
const ObjectId = mongoose.Types.ObjectId;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

// Create category
exports.createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            });
        }

        const categoryDetails = await Category.create({
            name: name,
            description: description,
        });
        console.log(categoryDetails);

        return res.status(200).json({
            success: true,
            message: 'Category created successfully',
            categoryDetails,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get all categories
exports.showAllCategory = async (req, res) => {
    try {
        const allCategory = await Category.find({}, { name: true, description: true });
        return res.status(200).json({
            success: true,
            message: 'All categories retrieved successfully',
            allCategory,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get category details
exports.categoryPageDetails = async (req, res) => {
  try {
      const { categoryId } = req.body;
      if (!categoryId) {
          return res.status(400).json({ success: false, message: "Category ID is required" });
      }

      const selectedCategory = await Category.findById(categoryId)
          .populate({
              path: "course",
              match: { status: "Published" },
              populate: "ratingAndReview",
          })
          .exec();

      if (!selectedCategory) {
          return res.status(404).json({ success: false, message: "Category not found" });
      }

      if (selectedCategory.course.length === 0) {
          return res.status(404).json({
              success: false,
              message: "No courses found for the selected category.",
          });
      }

      const categoriesExceptSelected = await Category.find({
          _id: { $ne: categoryId },
      });

      let differentCategory = await Category.findOne(
          categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]._id
      )
          .populate({
              path: "course",
              match: { status: "Published" },
          })
          .exec();

      const allCategories = await Category.find()
          .populate({
              path: "course",
              match: { status: "Published" },
              populate: {
                  path: "instructor",
              },
          })
          .exec();

      const allCourses = allCategories.flatMap((category) => category.course);
   
      const mostSellingCourses = allCourses
          .sort((a, b) => b.sold - a.sold)
          .slice(0, 10);
      

      res.status(200).json({
          success: true,
          data: {
              selectedCategory,
              differentCategory,
              mostSellingCourses,
          },
      });
  } catch (error) {
      return res.status(500).json({
          success: false,
          message: "Internal server error",
          error: error.message,
      });
  }
}
