const RatingAndReview = require("../models/RatingAndReview");
const Course = require("../models/Course");

// Create rating

exports.CreateRating = async (req, res) => {
  try {
    const userId = req.user.id;
    const { rating, review, courseId } = req.body;
    const courseDetails = await Course.findOne({
      _id: courseId,
      studentEnrolled: { $elemMatch: { $eq: userId } },
    });
    if (!courseDetails) {
      return res.status(404).json({
        success: false,
        message: "Student is not enrolled in the course",
      });
    }
    const alreadyReviewd = await RatingAndReview.findOne({
      user: userId,
      course: courseId,
    });
    if (alreadyReviewd) {
      return res.status(403).json({
        success: false,
        message: "Course is already reviewed by the user",
      });
    }
    const ratingReview = await RatingAndReview.create({
      rating: review,
      course: courseId,
      user: userId,
    });
    await Course.findByIdAndUpdate(
      { _id: courseId },
      {
        $push: { ratingAndReviews: ratingReview._id },
      },
      { new: true }
    );

    return res.status(200).json({
      success: false,
      message: "Rating and review created succesfully",
      ratingReview,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// getAverageRating

exports.getAverageRating = async (req, res) => {
  try {
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
