const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {saveRedirectURL} = require("../middleware");
const router = express.Router({mergeParams: true});
const userControllers = require("../controllers/user");

router.route("/signup")
//signup get route
.get(userControllers.renderSignupForm )
//signup post route
.post(wrapAsync( userControllers.signupUser));


router.route("/login")
//login get route
.get(userControllers.renderLoginForm)
//login post route
.post(saveRedirectURL, 
    passport.authenticate("local", {failureRedirect: "/login", 
        failureFlash: true}), 
        wrapAsync( userControllers.loginUser
));

//logout
router.get("/logout", userControllers.logoutUser);

module.exports = router;