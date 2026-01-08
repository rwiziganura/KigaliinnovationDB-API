const db = require('./DB');

// Simple test - just verify database queries work
console.log('Testing database operations...\n');

// Test 1: Get all todos
console.log('1. Getting all todos...');
db.query('SELECT * FROM todos', (err, results) => {
  if (err) {
    console.error('   Error:', err.message);
  } else {
    console.log('   Success! Found', results.length, 'todos');
    console.log('   Todos:', results);
  }
  
  // Test 2: Insert a todo
  console.log('\n2. Adding a new todo...');
  db.query('INSERT INTO todos (title) VALUES (?)', ['Test Todo ' + Date.now()], (err, result) => {
    if (err) {
      console.error('   Error:', err.message);
    } else {
      console.log('   Success! Added todo with ID:', result.insertId);
      
      // Test 3: Update a todo
      console.log('\n3. Updating a todo...');
      db.query('UPDATE todos SET completed = 1 WHERE id = ?', [result.insertId], (err, updateResult) => {
        if (err) {
          console.error('   Error:', err.message);
        } else {
          console.log('   Success! Updated', updateResult.affectedRows, 'todo(s)');
          
          // Test 4: Delete a todo
          console.log('\n4. Deleting a todo...');
          db.query('DELETE FROM todos WHERE id = ?', [result.insertId], (err, deleteResult) => {
            if (err) {
              console.error('   Error:', err.message);
            } else {
              console.log('   Success! Deleted', deleteResult.affectedRows, 'todo(s)');
            }
            
            console.log('\n✅ All database tests complete!');
            process.exit(0);
          });
        }
      });
    }
  });
});
