const User = require("../models/user");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
}

module.exports.signupUser = async(req, res, next)=> {
    try{
        let {username, email, password} =req.body;
        const newUser = new User({username, email});
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, (err) => {
            if(err){
                return next(err);
            }
            req.flash("success", "Welcome to WonderLust!");
            res.redirect("/listings");
        });
            
    }catch(err){
        req.flash("error", err.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
}

module.exports.loginUser = async(req, res)=> {
    req.flash("success", "Welcome to WonderLust!");
    res.redirect(res.locals.redirectURL);
}

module.exports.logoutUser = (req, res, next) => {
    req.logOut((err) => {
        if(err){
           return next(err);
        }
        req.flash("success", "You are logged out now!");
        res.redirect("/listings");
    })
}
