const express = require("express");
const userRouter = express.Router();
const fs = require("fs");
const path = require("path");

const wardrobeFile = path.join(__dirname, "wardrobe.json");
const outfitFile = path.join(__dirname, "outfit.json");

userRouter.get("/", (req, res) => {
  res.send("✅ Wardrobe Organizer API is running");
});

// Ensure files exist (initialize as [] if missing/empty)
if (
  !fs.existsSync(outfitFile) ||
  fs.readFileSync(outfitFile, "utf-8").trim() === ""
) {
  fs.writeFileSync(outfitFile, JSON.stringify([], null, 2));
}
if (
  !fs.existsSync(wardrobeFile) ||
  fs.readFileSync(wardrobeFile, "utf-8").trim() === ""
) {
  fs.writeFileSync(wardrobeFile, JSON.stringify([], null, 2));
}

// Helper: normalize type strings to a canonical short form
function normalizeTypeInput(t) {
  if (!t) return null;
  const s = t.toString().toLowerCase().replace(/[\s-]/g, ""); // remove spaces & dashes
  // map common variations -> canonical
  if (s === "tops" || s === "top") return "top";
  if (s === "bottoms" || s === "bottom") return "bottom";
  if (s === "onepiece" || s === "onepiece") return "onepiece";
  if (s === "accessories" || s === "accessory") return "accessories";
  return s;
}

function normalizeItemType(itemType) {
  if (!itemType) return "";
  return itemType.toString().toLowerCase().replace(/[\s-]/g, "");
}

// ===============================
// WARDROBE ROUTES
// ===============================

// Get ALL wardrobe items
userRouter.get("/wardrobe", (req, res) => {
  try {
    const data = fs.readFileSync(wardrobeFile, "utf-8");
    const wardrobe = JSON.parse(data);
    res.json(wardrobe);
  } catch (err) {
    console.error("Error reading wardrobe.json:", err);
    res.status(500).json({ error: "Failed to read wardrobe data" });
  }
});

// Explicit category routes

// Get only tops
userRouter.get("/wardrobe/tops", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const tops = wardrobe.filter(
    (item) => normalizeItemType(item.type) === "top"
  );
  res.json(tops);
});

// Get only bottoms
userRouter.get("/wardrobe/bottoms", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const bottoms = wardrobe.filter(
    (item) => normalizeItemType(item.type) === "bottom"
  );
  res.json(bottoms);
});

// Get only accessories
userRouter.get("/wardrobe/accessories", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const accessories = wardrobe.filter(
    (item) => normalizeItemType(item.type) === "accessories"
  );
  res.json(accessories);
});

// Get only one-piece items
userRouter.get("/wardrobe/onepiece", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const onePiece = wardrobe.filter(
    (item) => normalizeItemType(item.type) === "onepiece"
  );
  res.json(onePiece);
});

// Generic route: get by type param (fallback)
userRouter.get("/wardrobe/:type", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const requested = normalizeTypeInput(req.params.type);
  if (!requested) return res.json([]);

  const filtered = wardrobe.filter(
    (item) => normalizeItemType(item.type) === requested
  );
  res.json(filtered);
});

// Add a new wardrobe item
userRouter.post("/wardrobe", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));

  const newItem = {
    id: Date.now().toString(),
    type: req.body.type, // accept "top" / "tops" / "one-piece" etc.
    color: req.body.color,
    description: req.body.description,
    imageUrl: req.body.imageUrl,
  };

  wardrobe.push(newItem);
  fs.writeFileSync(wardrobeFile, JSON.stringify(wardrobe, null, 2), "utf-8");

  res.status(201).json(newItem);
});

// ===============================
// OUTFIT ROUTES
// ===============================

// Get all outfits
userRouter.get("/outfits", (req, res) => {
  const outfits = JSON.parse(fs.readFileSync(outfitFile, "utf-8"));
  res.json(outfits);
});

// Create a new outfit (selected wardrobe items)
userRouter.post("/outfits", (req, res) => {
  const selectedItems = req.body.selectedItems; // array of wardrobe IDs (strings)
  if (
    !selectedItems ||
    (Array.isArray(selectedItems) && selectedItems.length === 0)
  ) {
    return res.status(400).json({ error: "No items selected" });
  }

  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));

  const outfitItems = wardrobe.filter((item) =>
    Array.isArray(selectedItems)
      ? selectedItems.includes(item.id.toString())
      : item.id.toString() === selectedItems.toString()
  );

  const outfits = JSON.parse(fs.readFileSync(outfitFile, "utf-8"));
  const newOutfit = { id: Date.now().toString(), items: outfitItems };

  outfits.push(newOutfit);
  fs.writeFileSync(outfitFile, JSON.stringify(outfits, null, 2), "utf-8");

  res.status(201).json(newOutfit);
});

// Delete a wardrobe item by ID
userRouter.delete("/wardrobe/:id", (req, res) => {
  try {
    const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
    const itemId = req.params.id;

    const updatedWardrobe = wardrobe.filter((item) => item.id !== itemId);

    fs.writeFileSync(
      wardrobeFile,
      JSON.stringify(updatedWardrobe, null, 2),
      "utf-8"
    );

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (err) {
    console.error("Error deleting item:", err);
    res.status(500).json({ error: "Failed to delete item" });
  }
});

// Delete an outfit by ID
userRouter.delete("/outfits/:id", (req, res) => {
  try {
    const outfits = JSON.parse(fs.readFileSync(outfitFile, "utf-8"));
    const outfitId = req.params.id;

    const updatedOutfits = outfits.filter((item) => item.id !== outfitId);

    fs.writeFileSync(
      outfitFile,
      JSON.stringify(updatedOutfits, null, 2),
      "utf-8"
    );

    res.status(200).json({ message: "Outfit deleted successfully" });
  } catch (err) {
    console.error("Error deleting outfit:", err);
    res.status(500).json({ error: "Failed to delete outfit" });
  }
});

module.exports = userRouter;
