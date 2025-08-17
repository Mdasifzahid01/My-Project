const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userControlller = require("../controllers/users.js");

router.route("/signup")
.get(userControlller.renderSingupForm)
.post(wrapAsync(userControlller.signupUser));


router.route("/login")
.get(userControlller.rednderLoginFrom)
.post(saveRedirectUrl, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
}), userControlller.loginUser);


//signup
// router.get("/signup", userControlller.renderSingupForm);

// router.post("/signup", wrapAsync(userControlller.signupUser));

//login
// router.get("/login", userControlller.rednderLoginFrom);

// router.post("/login",saveRedirectUrl, passport.authenticate("local", {
    // failureRedirect: "/login",
    // failureFlash: true,
// }), userControlller.loginUser);


//logout
router.get("/logout", userControlller.logoutUser);

module.exports = router;