const express = require("express");

const router = express.Router();

const {
    createRequest,
    getAllRequests,
    acceptRequest,
    completeRequest,
    getFarmerRequests,
    getRequestsByStatus,
    getMyAcceptedRequests
} = require("../controllers/requestController");

// Farmer Routes
router.post("/create", createRequest);
router.get("/farmer/:farmerId", getFarmerRequests);

// Waste Management Routes
router.get("/", getAllRequests);
router.put("/accept", acceptRequest);
router.put("/complete", completeRequest);
router.get("/status/:status", getRequestsByStatus);
router.get("/accepted/:id", getMyAcceptedRequests);

// Export Router
module.exports = router;