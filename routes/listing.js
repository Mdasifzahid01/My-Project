// routes/listing.js
const express = require("express");
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const Listing = require('../models/listing.js');
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const upload = multer({ dest: 'uploads/' });

// uses router.route
router
.route("/")
.get(wrapAsync(listingController.index))
// .post(isLoggedIn, validateListing, wrapAsync(listingController.createListing));
.post( upload.single('listing[image]'), (req, res) => {
    res.send(req.file);
});

router
.route("/new")
.get(isLoggedIn, listingController.renderNewForm);

router
.route("/:id")
.get( wrapAsync(listingController.showListing))
.put( isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing))
.delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

router
.route("/:id/edit")
.get(isLoggedIn, isOwner, wrapAsync(listingController.editListing));
   
module.exports = router;

// index route
// router.get("/", wrapAsync(listingController.index));
  
  // new route
//   router.get("/new", isLoggedIn, listingController.renderNewForm);
  
  // show route 
//   router.get("/:id", wrapAsync(listingController.showListing));

   // create route
 //   router.post("/", isLoggedIn, validateListing, wrapAsync(listingController.createListing));
   
   // edit route
//    router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListing));
   
   // update route
//    router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing));
   
   // delete route
//    router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

 