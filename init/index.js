if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main().then(()=>{
    console.log("connection established successfully!");
})
.catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(process.env.ATLASDB_URL);
}

const initDB =async() => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: '67c5c2caf48cec94bc82fb74',
        geometry: {
            type: "Point",
            coordinates: [77.2090, 28.6139] // dummy coordinates (Delhi)
        }
    }));
    await Listing.insertMany(initData.data);
    console.log("Data is initialized");
}

initDB(); 