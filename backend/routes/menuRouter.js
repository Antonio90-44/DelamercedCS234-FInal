// menuRouter.js
// Antonio De la Merced
// 03/16/2026

const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menuController");

// GET all menu items, with optional category filter
router.get("/", menuController.getAllMenuItems);

// GET a single menu item by ID
router.get("/:theMenuId", async (req, res) => {
  try {
    const item = await menuController.getMenuItemById(req, res);
    // controller already sends the response
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST - add new menu item
router.post("/", menuController.addMenuItem);

// PUT - edit menu item by ID
router.put("/:theMenuId", menuController.editMenuItem);

// DELETE - delete menu item by ID
router.delete("/:theMenuId", menuController.deleteMenuItem);

module.exports = router;