const http = require('http');

function testEndpoint(method, path, data = null) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({ 
          status: res.statusCode, 
          body: body,
          method,
          path,
          success: res.statusCode >= 200 && res.statusCode < 300
        });
      });
    });

    req.on('error', (err) => {
      resolve({
        status: 0,
        body: err.message,
        method,
        path,
        success: false
      });
    });

    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Todo App API...\n');
  
  // Test 1: GET existing todos
  console.log('1️⃣  GET /api/todos');
  let result = await testEndpoint('GET', '/api/todos');
  console.log(`   Status: ${result.status}`);
  console.log(`   Response: ${result.body}\n`);
  
  // Test 2: POST new todo
  console.log('2️⃣  POST /api/todos (adding "Test Task")');
  result = await testEndpoint('POST', '/api/todos', { title: 'Test Task' });
  console.log(`   Status: ${result.status}`);
  console.log(`   Response: ${result.body}\n`);
  
  // Test 3: GET todos again to verify POST worked
  console.log('3️⃣  GET /api/todos (verify POST)');
  result = await testEndpoint('GET', '/api/todos');
  console.log(`   Status: ${result.status}`);
  const todos = JSON.parse(result.body || '[]');
  console.log(`   Count: ${todos.length}`);
  if (todos.length > 0) {
    console.log(`   Last todo: "${todos[todos.length-1].title}"\n`);
  }
  
  // Test 4: PUT (update) todo
  if (todos.length > 0) {
    const todoId = todos[0].id;
    console.log(`4️⃣  PUT /api/todos/${todoId} (update first todo)`);
    result = await testEndpoint('PUT', `/api/todos/${todoId}`, { 
      title: 'Updated Task', 
      completed: 1 
    });
    console.log(`   Status: ${result.status}`);
    console.log(`   Response: ${result.body}\n`);
  }
  
  // Test 5: DELETE todo
  if (todos.length > 0) {
    const todoId = todos[todos.length-1].id;
    console.log(`5️⃣  DELETE /api/todos/${todoId} (delete last todo)`);
    result = await testEndpoint('DELETE', `/api/todos/${todoId}`);
    console.log(`   Status: ${result.status}`);
    console.log(`   Response: ${result.body}\n`);
  }
  
  console.log('✅ Tests complete!');
}

runTests();
