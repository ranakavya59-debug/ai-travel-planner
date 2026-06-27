const express = require("express");

const router = express.Router();

const {
    generateTravelPlan
} = require("../controllers/travelController");

router.post("/generate", generateTravelPlan);

module.exports = router;