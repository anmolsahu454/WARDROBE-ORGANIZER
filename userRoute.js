const express = require("express");
const userRouter = express.Router();
const fs = require("fs");
const path = require("path");
const wardrobeFile = path.join(__dirname, "wardrobe.json");
const outfitFile = path.join(__dirname, "outfit.json");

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

userRouter.get("/", (req, res) => {
  res.render("home", {
    pageTitle: "My Wardrobe",
    currentPage: "wardrobe",
  });
});

userRouter.get("/add-item", (req, res) => {
  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile));
  res.render("addItem", {
    pageTitle: "Add Outfit",
    currentPage: "add-item",
    wardrobe: wardrobe,
  });
});

userRouter.post("/add-item", (req, res) => {
  const { type, color, description, imageUrl } = req.body;
  console.log("New Outfit:", type, color, description);

  const wardrobe = JSON.parse(fs.readFileSync(wardrobeFile));

  const id = Math.floor(Math.random() * 100000);

  const newItem = {
    id,
    type,
    color,
    description,
    imageUrl,
  };

  wardrobe.push(newItem);

  fs.writeFileSync(wardrobeFile, JSON.stringify(wardrobe, null, 2));

  console.log("New Item Saved:", newItem);

  res.redirect("/");
});

userRouter.get("/tops", (req, res) => {
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const tops = wardrobeData.filter((item) => item.type === "top");

  res.render("tops", { tops, pageTitle: "Tops", currentPage: "tops" });
});

userRouter.get("/MyWardrobe", (req, res) => {
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  res.render("wardrobe", {
    pageTitle: "My Wardrobe",
    currentPage: "MyWardrobe",
    wardrobe: wardrobeData,
  });
});

userRouter.post("/MyWardrobe", (req, res) => {
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));

  const newItem = {
    id: req.body.id,
    type: req.body.type,
    color: req.body.color,
    imageUrl: req.body.imageUrl,
    description: req.body.description,
  };

  wardrobeData.push(newItem);
  fs.writeFileSync(wardrobeFile, JSON.stringify(wardrobeData, null, 2));

  res.redirect("/");
});

userRouter.get("/bottoms", (req, res) => {
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const bottoms = wardrobeData.filter((item) => item.type === "bottom");

  res.render("bottom", {
    bottoms,
    pageTitle: "Bottoms",
    currentPage: "bottoms",
  });
});

userRouter.get("/accessories", (req, res) => {
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));
  const accessories = wardrobeData.filter(
    (item) => item.type === "accessories"
  );

  res.render("accesories", {
    accessories,
    pageTitle: "accesories",
    currentPage: "Accesories",
  });
});

userRouter.get("/makeAnOutfit", (req, res) => {
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));

  const tops = wardrobeData.filter((item) => item.type === "top");
  const bottoms = wardrobeData.filter((item) => item.type === "bottom");
  const accessories = wardrobeData.filter(
    (item) => item.type === "accessories"
  );

  res.render("makeAnOutfit", {
    tops,
    bottoms,
    accessories,
    pageTitle: "Make an Outfit",
    currentPage: "outfits",
  });
});

// POST route for creating an outfit
userRouter.post("/makeAnOutfit", (req, res) => {
  const selectedItems = req.body.selectedItems; // this will be array of item IDs

  if (!selectedItems || selectedItems.length === 0) {
    return res.redirect("/makeAnOutfit"); // nothing selected, go back
  }

  // Read wardrobe
  const wardrobeData = JSON.parse(fs.readFileSync(wardrobeFile, "utf-8"));

  // Find the actual items by ID
  const outfitItems = wardrobeData.filter((item) =>
    Array.isArray(selectedItems)
      ? selectedItems.includes(item.id.toString())
      : item.id.toString() === selectedItems
  );

  // Read outfits.json
  let outfits = [];
  if (fs.existsSync(outfitFile)) {
    outfits = JSON.parse(fs.readFileSync(outfitFile, "utf-8"));
  }

  // New outfit object
  const newOutfit = {
    id: Date.now(),
    items: outfitItems,
  };

  outfits.push(newOutfit);

  // Save back
  fs.writeFileSync(outfitFile, JSON.stringify(outfits, null, 2));

  res.redirect("/outfits"); // redirect to outfits page
});

module.exports = userRouter;
