const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@123",      // We'll update this
    database: "stubble_management"
});

connection.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed");
        console.error(err);
        return;
    }

    console.log("✅ Connected to MySQL Database");
});

module.exports = connection;