const http = require('http');

console.log('Testing single GET request...\n');

const req = http.get('http://localhost:3000/api/todos', (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}\n`);
  
  let data = '';
  res.on('data', chunk => {
    console.log(`Received data: ${chunk.length} bytes`);
    data += chunk;
  });
  
  res.on('end', () => {
    console.log(`Total data received: ${data.length} bytes`);
    console.log(`Content:\n${data}`);
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error(`Error: ${err.message}`);
  console.error(`Code: ${err.code}`);
  process.exit(1);
});

// Set timeout
setTimeout(() => {
  console.error('Request timed out after 5 seconds');
  process.exit(1);
}, 5000);
