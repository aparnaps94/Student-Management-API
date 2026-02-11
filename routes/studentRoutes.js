const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const auth = require("../middleware/auth");

router.post("/login", studentController.login);
router.get("/getTasks", auth("student"), studentController.getTasks);
router.put("/updateTask/:id", auth("student"), studentController.updateTask);

module.exports = router;
