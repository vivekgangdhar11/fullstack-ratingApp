const express = require("express");
const router = express.Router();
const { auth, isAdmin, isStoreOwner } = require("../middleware/auth");
const { storeValidationRules } = require("../middleware/validation");
const storeController = require("../controllers/storeController");

// Public routes
router.get("/", storeController.listStores);
router.get("/:id", storeController.getStoreDetails);

// Admin only routes
router.post(
  "/",
  auth,
  isAdmin,
  storeValidationRules(),
  storeController.createStore
);

// Store owner routes
router.get("/owner/stats", auth, isStoreOwner, storeController.getStoreStats);

module.exports = router;
