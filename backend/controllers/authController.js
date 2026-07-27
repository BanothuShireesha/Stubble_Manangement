const bcrypt = require("bcrypt");
const db = require("../config/db");

// ================= REGISTER =================

const registerUser = async (req, res) => {

    const { name, email, phone, password, role } = req.body;

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users
            (name, email, phone, password, role)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [name, email, phone, hashedPassword, role],
            (err, result) => {

                if (err) {

                    console.error(err);

                    if (err.code === "ER_DUP_ENTRY") {
                        return res.status(400).json({
                            message: "Email already exists"
                        });
                    }

                    return res.status(500).json({
                        message: "Internal Server Error"
                    });
                }

                return res.status(201).json({
                    message: "User Registered Successfully"
                });

            }
        );

    }
    catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

// ================= LOGIN =================
// ================= LOGIN =================

const loginUser = async (req, res) => {

    console.log("LOGIN API CALLED");
    console.log(req.body);

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Internal Server Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const user = results[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        res.status(200).json({
            message: "Login Successful",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    });

};
module.exports = {
    registerUser,
    loginUser
};