// menuController.js
// Antonio De la Merced
// 03/16/2026

const MenuItem = require("../models/MenuItem");

// GET all menu items (with optional category filter)
exports.getAllMenuItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;

    const items = await MenuItem.find(filter);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET single menu item by ID
exports.getMenuItemById = async (req, res) => {
  try {
    const id = req.params.theMenuId;
    const item = await MenuItem.findById(id);

    if (!item) return res.status(404).json({ error: "Menu item not found" });

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST - add new menu item
exports.addMenuItem = async (req, res) => {
  try {
    const newItem = new MenuItem({
      name: req.body.name,
      category: req.body.category,
      price: req.body.price,
      description: req.body.description,
      available: req.body.available,
    });

    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT - edit menu item by ID
exports.editMenuItem = async (req, res) => {
  try {
    const id = req.params.theMenuId;

    const updatedItem = await MenuItem.findByIdAndUpdate(
      id,
      {
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        description: req.body.description,
        available: req.body.available,
      },
      { new: true } 
    );

    if (!updatedItem) return res.status(404).json({ error: "Menu item not found" });

    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE - delete menu item by ID
exports.deleteMenuItem = async (req, res) => {
  try {
    const id = req.params.theMenuId;
    const deletedItem = await MenuItem.findByIdAndDelete(id);

    if (!deletedItem) return res.status(404).json({ error: "Menu item not found" });

    res.status(200).json({ message: "Menu item deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};