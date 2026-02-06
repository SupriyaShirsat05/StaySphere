if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const path = require("path");
const ExpressError = require("./utils/ExpressErrors.js");

const cookieParser = require("cookie-parser");
const session = require("express-session");

const mongoStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const app= express();
const reviewsRouter = require("./routes/review.js");
const listingsRouter = require("./routes/listing.js");
const userRouter = require("./routes/user.js");
const { error } = require("console");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(cookieParser("secretecode"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"public")));

app.engine('ejs',ejsMate);

const dbUrl = process.env.ATLASDB_URL;
console.log(process.env.ATLASDB_URL);

main().then(()=>{
    console.log("connection established successfully!");
})
.catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(dbUrl);
}

const store = mongoStore.create({
    mongoUrl: dbUrl,
    crypto : {
        secret : process.env.SECRET
    },
    touchAfter : 7 * 24 * 3600,
});

store.on("error", () => {
    console.log(error);
});

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: "false",
    saveUninitialized: "true",
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge:  7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/",userRouter);

// app.get("/getcookies", (req, res) => {
//     res.cookie("name", "ruhi", {signed : true});
//     res.send("this route is working ");
// });

// app.get("/verify", (req, res) => {
//     console.log(req.signedCookies);
//     res.send("this route is working ");
// });

// app.get("/greet", (req, res) => {
//     let {name = "Anonymous"} = req.cookies;
//     res.send(`Have a good day ${name}!`);
// });

app.all("*", (req, res, next) =>{
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let {status = 500, message = "Something Went Wrong!"} = err;
    res.render("error.ejs", {err});
    //res.status(status).send(message);
});

app.listen(8080, ()=>{
    console.log("listning on port 8080");
});

