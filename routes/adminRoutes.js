const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const auth = require("../middleware/auth");

router.post("/login", adminController.login);
router.post("/register", adminController.register);
router.post("/addStudent", auth("admin"), adminController.addStudent);
router.post("/assignTask", auth("admin"), adminController.assignTask);

module.exports = router;
