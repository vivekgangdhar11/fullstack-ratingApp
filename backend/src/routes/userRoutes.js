const express = require("express");
const router = express.Router();
const { auth, isAdmin } = require("../middleware/auth");
const { userValidationRules } = require("../middleware/validation");
const userController = require("../controllers/userController");

// Public routes
router.post("/login", userController.login);
router.post("/register", userValidationRules(), userController.register);

// Protected routes
router.put("/password", auth, userController.updatePassword);

// Admin only routes
router.get("/dashboard/stats", auth, isAdmin, userController.getDashboardStats);
router.get("/list", auth, isAdmin, userController.listUsers);

module.exports = router;
