const mongoose = require("mongoose");
const Review = require("./review.js");
const { ref } = require("joi");

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    img: {
       url: String,
       filename: String
    },
    desc: {
        type: String
    },
    price: {
        type: Number
    },
    location: {
        type: String
    },
    country: {
        type: String
    },
    reviews:[{
        type: mongoose.Schema.Types.ObjectId,
        ref : "Review"
    }],
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    geometry: {
        type: {
            type: String,
            enum: ['Point'],  // Only 'Point' is supported for now
            required: true
        },
        coordinates: {
            type: [Number],  // [longitude, latitude]
            required: true
        }
    },
});

listingSchema.index({ geometry: '2dsphere' }); 

listingSchema.post("findOneAndDelete", async( listing) => {
    if(listing){
        await Review.deleteMany({_id : {$in : listing.reviews}});
    }
});

module.exports = mongoose.model("Listing", listingSchema);
