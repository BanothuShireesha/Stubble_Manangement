const db = require("../config/db");

// ===============================
// Get Orders For a Farmer
// ===============================
const getFarmerOrders = (req, res) => {

    const farmerId = req.params.id;

    const sql = `
        SELECT
            fo.id,
            fo.quantity,
            fo.total_price,
            f.fertilizer_name,
            u.name AS seller_name,
            'Completed' AS status
        FROM fertilizer_orders fo
        JOIN fertilizers f ON fo.fertilizer_id = f.id
        JOIN users u ON f.waste_manager_id = u.id
        WHERE fo.farmer_id = ?
        ORDER BY fo.id DESC
    `;

    db.query(sql, [farmerId], (err, result) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch orders."
            });
        }

        res.json(result);

    });

};

// ===============================
// Add Fertilizer
// ===============================
const addFertilizer = (req, res) => {

    const {
        waste_manager_id,
        fertilizer_name,
        description,
        quantity,
        price
    } = req.body;

    const image = req.file
        ? "uploads/" + req.file.filename
        : "";

    const sql = `
    INSERT INTO fertilizers
    (
        waste_manager_id,
        fertilizer_name,
        description,
        quantity,
        price,
        image
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            waste_manager_id,
            fertilizer_name,
            description,
            quantity,
            price,
            image
        ],
        (err) => {

            if(err){
                console.error(err);
                return res.status(500).json({
                    message:"Failed to add fertilizer."
                });
            }

            res.json({
                message:"Fertilizer Added Successfully"
            });

        }
    );

};

// Get Fertilizers of Logged-in Waste Manager
// ===============================
const getAllFertilizers = (req, res) => {

    const sql = `
    SELECT
        fertilizers.*,
        users.name,
        users.phone
    FROM fertilizers
    JOIN users
        ON fertilizers.waste_manager_id = users.id
    ORDER BY fertilizers.created_at DESC
`;
    db.query(sql, (err, results) => {

        if(err){
            console.error(err);
            return res.status(500).json({
                message:"Failed to load fertilizers."
            });
        }

        res.json(results);

    });

};
// ===============================
// Buy Fertilizer
// ===============================

const buyFertilizer = (req, res) => {

    const {

        fertilizer_id,

        farmer_id,

        quantity

    } = req.body;

    const qtyNum = parseFloat(quantity);

    if (!fertilizer_id || !farmer_id || isNaN(qtyNum) || qtyNum <= 0) {

        return res.status(400).json({
            message: "Please enter a valid quantity."
        });

    }

    // Check available stock

    db.query(

        "SELECT * FROM fertilizers WHERE id=?",

        [fertilizer_id],

        (err, result) => {
            if (err) {

    console.error("UPDATE ERROR:", err);

    return res.status(500).json({
        message: "Failed to update stock."
    });

}
            

            if (result.length === 0) {

                return res.status(404).json({
                    message: "Fertilizer not found."
                });

            }

            const fertilizer = result[0];

            const availableStock = parseFloat(fertilizer.quantity);

            if (isNaN(availableStock)) {

                return res.status(500).json({
                    message: "This fertilizer has invalid stock data. Please contact the seller."
                });

            }

            if (qtyNum > availableStock) {

                return res.status(400).json({

                    message: "Not enough stock available."

                });

            }

            const remainingStock = availableStock - qtyNum;

            const totalPrice = fertilizer.price * qtyNum;

            // Reduce Stock

            db.query(

                "UPDATE fertilizers SET quantity=? WHERE id=?",

                [remainingStock, fertilizer_id],

                (err) => {

                    if (err) {

                        console.error(err);

                        return res.status(500).json({
                            message: "Failed to update stock."
                        });

                    }

                    // Save Order

                    const orderSql = `
                        INSERT INTO fertilizer_orders
                        (
                            fertilizer_id,
                            farmer_id,
                            quantity,
                            total_price
                        )
                        VALUES (?, ?, ?, ?)
                    `;

                    db.query(

                        orderSql,

                        [
                            fertilizer_id,
                            farmer_id,
                            qtyNum,
                            totalPrice
                        ],

                        (err) => {

                            if (err) {

                                console.error(err);

                                return res.status(500).json({
                                    message: "Failed to place order."
                                });

                            }

                            res.json({

                                message:
                                "Order placed successfully."

                            });

                        }

                    );

                }

            );

        }

    );

};


// ===============================
// Edit Fertilizer
// ===============================
const editFertilizer = (req, res) => {

    const { id, price, quantity } = req.body;

    const sql = `
        UPDATE fertilizers
        SET
            price = ?,
            quantity = ?
        WHERE id = ?
    `;

    db.query(sql, [price, quantity, id], (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to update fertilizer."
            });
        }

        res.json({
            message: "Fertilizer Updated Successfully."
        });

    });

};



// ===============================
// Delete Fertilizer
// ===============================
const deleteFertilizer = (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM fertilizers
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Failed to delete fertilizer."
            });

        }

        res.json({
            message: "Fertilizer Deleted Successfully."
        });

    });

};


module.exports = {

    getFarmerOrders,

    addFertilizer,

    getAllFertilizers,

    buyFertilizer,

    editFertilizer,

    deleteFertilizer

};