const Listing = require("../models/listing");

module.exports.index = async(req, res) => {
    let listings = await Listing.find();
    res.render("listings/index.ejs", {listings});
}

module.exports.renderNewForm = async(req, res) => {
    res.render("listings/new.ejs");
}

module.exports.createListing = async(req, res, next) => {

    let location = req.body.listing.location;

    let geoResponse = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`);
    let geoData = await geoResponse.json();

    if (geoData.length === 0) {
        req.flash("error", "Location not found!");
        return res.redirect("/listings/new");
    }

    console.log(geoData);

    let latitude = parseFloat(geoData[0].lat);
    let longitude = parseFloat(geoData[0].lon);

    let geoJson = {
        type: "Point",
        coordinates: [latitude, longitude]
    };

    let url = req.file.path;
    let filename = req.file.filename; 
    
    let newListing= new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.img = {url, filename};

    newListing.geometry = geoJson;

    await newListing.save();
    req.flash("success", "New Listing is Saved!")
    res.redirect("/listings");
}

module.exports.showListing = async(req, res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id).populate({ path: "reviews", populate: {path: "author"}}).populate("owner");
    if(!listing){
        req.flash("error", "Listing not found!");
        res.redirect("/listings");
    }
    if (!listing.owner) {   //default user
        listing.owner = { username: "Admin" };
    }
       // console.log(listing);
    res.render("listings/show.ejs", {listing});
}

module.exports.renderEditForm = async(req, res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing not found!");
        res.redirect("/listings");
    }

    let originalImgUrl = listing.img.url;
    originalImgUrl = originalImgUrl.replace("/upload","/upload/h_300,w_250" )

    res.render("listings/edit.ejs",{listing, originalImgUrl});
}
 
module.exports.editListing = async(req, res) => {
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if (req.file) {
        console.log("File Uploaded:", req.file);
        let url = req.file.path;
        let filename = req.file.filename;

        listing.img = { url, filename };
        await listing.save();
    }

    req.flash("success", "Updated listing is Saved!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async(req, res) => {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted!")
    res.redirect("/listings");
}