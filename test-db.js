const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todo_db"
});

db.connect((err) => {
  if (err) {
    console.error("Connection error:", err);
  } else {
    console.log("✅ Connected to database");
    
    // Test query
    db.query("SELECT * FROM todos", (err, results) => {
      if (err) {
        console.error("Query error:", err);
      } else {
        console.log("Current todos:", results);
        console.log("Number of todos:", results.length);
      }
      db.end();
    });
  }
});
