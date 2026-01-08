const mysql = require("mysql2");

// Connect without selecting database first
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: ""
});

connection.connect((err) => {
  if (err) {
    console.error("❌ Failed to connect to MySQL:", err.message);
    console.error("\n⚠️  Make sure MySQL is running!");
    process.exit(1);
  }
  
  console.log("✅ Connected to MySQL");
  
  // Create database
  connection.query("CREATE DATABASE IF NOT EXISTS todo_db", (err) => {
    if (err) {
      console.error("❌ Failed to create database:", err.message);
      process.exit(1);
    }
    console.log("✅ Database created/already exists");
    
    // Switch to the database
    connection.query("USE todo_db", (err) => {
      if (err) {
        console.error("❌ Failed to use database:", err.message);
        process.exit(1);
      }
      
      // Create table
      const createTableSQL = `
        CREATE TABLE IF NOT EXISTS todos (
          id INT AUTO_INCREMENT PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          completed TINYINT(1) DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;
      
      connection.query(createTableSQL, (err) => {
        if (err) {
          console.error("❌ Failed to create table:", err.message);
          process.exit(1);
        }
        console.log("✅ Table created/already exists");
        console.log("\n✨ Database initialization complete!");
        connection.end();
        process.exit(0);
      });
    });
  });
});
