const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todo_db"
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    console.error("\n⚠️  Please make sure:");
    console.error("   1. MySQL is installed and running");
    console.error("   2. Run the db_init.sql file to create the database");
    console.error("   3. MySQL credentials in DB.js are correct\n");
  } else {
    console.log("✅ MySQL Connected successfully");
  }
});

module.exports = db;
