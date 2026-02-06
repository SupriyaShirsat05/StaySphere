const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingControllers = require("../controllers/listing.js");
const multer = require("multer");

const {storage, cloudinary} = require("../cloudConfig.js");
const upload = multer({storage});


router.route("/")
//index route
.get(wrapAsync(listingControllers.index))
//create listing route
.post(isLoggedIn, 
    upload.single("listing[img]"), 
    wrapAsync( listingControllers.createListing ));

//new ejs route
router.get("/new",isLoggedIn , wrapAsync( listingControllers.renderNewForm));

router.route("/:id")
//show route
.get(wrapAsync( listingControllers.showListing )) 
//edit listing put route
.put(isLoggedIn, isOwner, upload.single("listing[img]") ,validateListing, wrapAsync( listingControllers.editListing ))
//listing delete route
.delete(isLoggedIn, isOwner , wrapAsync( listingControllers.deleteListing ));


//edit get route
router.get("/:id/edit", isLoggedIn, isOwner, 
    wrapAsync( listingControllers.renderEditForm ));


module.exports = router;