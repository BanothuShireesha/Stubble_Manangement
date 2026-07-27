const express = require("express");
const upload = require("../middleware/upload");

const router = express.Router();

const {

    getFarmerOrders,

    addFertilizer,

    getAllFertilizers,

    buyFertilizer,

    editFertilizer,

    deleteFertilizer

} = require("../controllers/fertilizerController");


// ====================================
// Get Orders For a Farmer
// GET /api/fertilizers/orders/farmer/:id
// ====================================
router.get("/orders/farmer/:id", getFarmerOrders);


// ====================================
// Add Fertilizer
// POST /api/fertilizers/add
// ====================================
router.post("/add", upload.single("image"), addFertilizer);

// ====================================
// Get All Fertilizers
// GET /api/fertilizers
// ====================================
router.get("/", getAllFertilizers);


// ====================================
// Edit Fertilizer
// PUT /api/fertilizers/edit
// ====================================
router.put("/edit", editFertilizer);


// ====================================
// Delete Fertilizer
// DELETE /api/fertilizers/delete/:id
// ====================================
router.delete("/delete/:id", deleteFertilizer);


// ====================================
// Buy Fertilizer
// POST /api/fertilizers/buy
// ====================================
router.post("/buy", buyFertilizer);


module.exports = router;