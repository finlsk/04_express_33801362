// Create a new router
const express = require("express");
const router = express.Router();


// Define the Consts and other Variables
const Dateandtime = new Date();


// Handle the main routes
router.get("/", (req, res) => res.send("Hello World!"));
router.get("/about", (req, res) => res.send ("<h1>This is the about page</h1>"));
router.get("/contact", (req, res) => res.send ("<h1>This is the contact page</h1>"));
router.get("/date", (req, res) => res.send ("<h1>Current date and time: " + Dateandtime + "</h1>"));


// Export the router object so index.js can access it
module.exports = router;