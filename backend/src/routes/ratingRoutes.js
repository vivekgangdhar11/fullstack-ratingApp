const express = require("express");
const router = express.Router();
const { auth } = require("../middleware/auth");
const { ratingValidationRules } = require("../middleware/validation");
const ratingController = require("../controllers/ratingController");

router.post("/", auth, ratingValidationRules(), ratingController.submitRating);
router.get("/user", auth, ratingController.getUserRatings);

module.exports = router;
