const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview} = require("../middleware.js");
const {isLoggedIn, isAuthor} = require("../middleware.js");
const reviewControllers = require("../controllers/review.js");

//review post route
router.post("/", isLoggedIn, validateReview, wrapAsync( reviewControllers.createReview));

//review delete route
router.delete("/:reviewId", isLoggedIn, isAuthor, wrapAsync( reviewControllers.destroyReview));

module.exports = router;