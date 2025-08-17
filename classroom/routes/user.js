const express = require('express');
const router = express.Router();

// Index route for users
router.get("/", (req, res) => {
    res.send("GET for users");
});

//Show route for users
router.get("/:id", (req, res) => {
    res.send("GET for user id");
});

//Post route for users
router.get("/", (req, res) => {
    res.send("POST for users");
});

//Delete route for users
router.get("/:id", (req, res) => {
    res.send("Delete for users id");
});

module.exports = router;