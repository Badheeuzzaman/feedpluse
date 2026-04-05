// src/routes/feedback.routes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/feedback.controller");
const auth = require("../middleware/auth.middleware");

router.post("/", controller.createFeedback);
router.get("/", auth, controller.getAllFeedback);
router.patch("/:id", auth, controller.updateFeedback);
router.delete("/:id", auth, controller.deleteFeedback);

module.exports = router;