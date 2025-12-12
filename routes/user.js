const {Router} = require('express');

const User = require('../models/user');

const router = Router();  // Create a new router object

router.get("/signup", (req, res) => {
    return res.render("signup"); // Render the 'signup' template when the /signup route is accessed
});

router.get("/signin", (req, res) => {
    return res.render("signin"); // Render the 'signin' template when the /signin route is accessed
});

router.post("/signup", async(req, res, next) => {
    // Logic to handle user signup will go here
    const{ fullName, email, password } = req.body;
    await User.create({ 
        fullName, 
        email, 
        password, 
    });
    return res.redirect("/");
});

router.post("/signin", async(req, res, next) => {
    // Logic to handle user signin will go here
    const{ email, password } = req.body;
    try {
    const token = await User.matchPasswordAndGenerateToken(email, password);

    //console.log('token', token);
    return res.cookie('token', token).redirect("/");
    } catch (error) {
        return res.render("signin", { 
            error: "Invalid email or password", 
        });
    }
});

router.get("/logout", (req, res) => {
    res.clearCookie("token").redirect("/"); // Clear the 'token' cookie and redirect to /signin
});

module.exports = router;  