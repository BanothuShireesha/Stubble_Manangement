const db = require("../config/db");

// Create Request
const createRequest = (req, res) => {

    const {
    farmer_id,
    crop_type,
    quantity,
    location,
    preferred_date,
    expected_price,
    remarks
} = req.body;

    const sql = `
    INSERT INTO requests
    (
        farmer_id,
        crop_type,
        quantity,
        location,
        preferred_date,
        expected_price,
        remarks
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
`;

    db.query(
    sql,
    [
        farmer_id,
        crop_type,
        quantity,
        location,
        preferred_date,
        expected_price,
        remarks
    ],
        (err) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to create request"
                });
            }

            res.status(201).json({
                message: "Request Submitted Successfully"
            });

        }
    );

};

// Get All Requests
// ===============================
// Get All Requests
// ===============================
const getAllRequests = (req, res) => {

    const sql = `
        SELECT
            requests.*,
            users.name,
            users.email,
            users.phone
        FROM requests
        JOIN users
        ON requests.farmer_id = users.id
        ORDER BY requests.id DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to load requests"
            });
        }

        res.json(results);

    });

};
// Accept Request
const acceptRequest = (req, res) => {

    const { id, waste_manager_id, pickup_date } = req.body;

    const sql = `
        UPDATE requests
        SET
            status='Accepted',
            waste_manager_id=?,
            pickup_date=?
        WHERE id=?
    `;

    db.query(
        sql,
        [waste_manager_id, pickup_date, id],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                message: "Request Accepted Successfully"
            });

        }
    );

};

// Complete Request
// Complete Request
const completeRequest = (req, res) => {

    const { id } = req.body;

    const sql = `
        UPDATE requests
        SET status = 'Completed'
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Failed to complete request"
            });

        }

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Request not found"
            });

        }

        res.json({
            message: "Pickup Completed Successfully"
        });

    });

};
// Farmer Requests
// ===============================
// Get Farmer Requests
// ===============================
const getFarmerRequests = (req, res) => {

    const farmerId = req.params.farmerId;

    const sql = `
        SELECT
            requests.id,
            requests.crop_type,
            requests.quantity,
            requests.location,
            requests.expected_price,
            requests.remarks,
            requests.preferred_date,
            requests.pickup_date,
            requests.status,
            requests.waste_manager_id,
            wm.name AS manager_name,
            wm.phone AS manager_phone
        FROM requests
        LEFT JOIN users wm
        ON requests.waste_manager_id = wm.id
        WHERE requests.farmer_id = ?
        ORDER BY requests.id DESC
    `;

    db.query(sql, [farmerId], (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to load requests"
            });
        }

        res.json(results);

    });

};

// Requests By Status
const getRequestsByStatus = (req, res) => {

    const status = req.params.status;

    const sql = `
        SELECT
            requests.*,
            users.name,
            users.email
        FROM requests
        JOIN users
        ON requests.farmer_id=users.id
        WHERE requests.status=?
        ORDER BY requests.id DESC
        `;

    db.query(sql, [status], (err, results) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Failed"
            });

        }

        res.json(results);

    });

};

// Accepted Requests Of Logged-in Waste Manager
const getMyAcceptedRequests = (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT
            requests.*,
            users.name,
            users.email
        FROM requests
        JOIN users
        ON requests.farmer_id=users.id
        WHERE
            requests.status='Accepted'
            AND requests.waste_manager_id=?
        ORDER BY requests.created_at DESC
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Database Error"
            });

        }

        res.json(results);

    });

};

module.exports = {
    createRequest,
    getAllRequests,
    acceptRequest,
    completeRequest,
    getFarmerRequests,
    getRequestsByStatus,
    getMyAcceptedRequests
};