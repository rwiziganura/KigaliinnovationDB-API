const http = require('http');

console.log('Testing API endpoints directly...\n');

// Test GET
console.log('📍 Testing GET /api/todos');
const getReq = http.get('http://localhost:3000/api/todos', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log(`   Status: ${res.statusCode}`);
    try {
      const todos = JSON.parse(data);
      console.log(`   Response: ${todos.length} todos found`);
      console.log(`   Sample: ${JSON.stringify(todos[0] || {})}\n`);
      
      // Test POST
      testPost();
    } catch (e) {
      console.log(`   Response: ${data}\n`);
      testPost();
    }
  });
});

getReq.on('error', (err) => {
  console.error(`   Error: ${err.message}\n`);
  testPost();
});

function testPost() {
  console.log('📍 Testing POST /api/todos');
  const postData = JSON.stringify({ title: 'Test Todo from API' });
  
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/todos',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': postData.length
    }
  };
  
  const postReq = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`   Status: ${res.statusCode}`);
      console.log(`   Response: ${data}\n`);
      
      // Test GET again to see if data was added
      testGetAgain();
    });
  });
  
  postReq.on('error', (err) => {
    console.error(`   Error: ${err.message}\n`);
    testGetAgain();
  });
  
  postReq.write(postData);
  postReq.end();
}

function testGetAgain() {
  console.log('📍 Testing GET /api/todos again (after POST)');
  const getReq2 = http.get('http://localhost:3000/api/todos', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`   Status: ${res.statusCode}`);
      try {
        const todos = JSON.parse(data);
        console.log(`   Response: ${todos.length} todos found`);
        if (todos.length > 0) {
          console.log(`   Latest: "${todos[todos.length-1].title}"`);
        }
      } catch (e) {
        console.log(`   Response: ${data}`);
      }
      
      console.log('\n✅ API tests complete!');
      process.exit(0);
    });
  });
  
  getReq2.on('error', (err) => {
    console.error(`   Error: ${err.message}`);
    process.exit(1);
  });
}
