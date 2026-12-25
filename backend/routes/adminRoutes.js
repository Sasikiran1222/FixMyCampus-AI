const express = require("express");
const router = express.Router();

const { getAllStudents } = require("../controllers/adminController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

router.get("/students", protect, adminOnly, getAllStudents);

module.exports = router;