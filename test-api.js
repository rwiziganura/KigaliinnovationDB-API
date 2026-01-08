// Test API endpoints
const http = require('http');

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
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
        resolve({ status: res.statusCode, body });
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function test() {
  try {
    console.log('Testing GET /api/todos...');
    let res = await makeRequest('GET', '/api/todos');
    console.log(`Status: ${res.status}`);
    console.log(`Response: ${res.body}\n`);

    console.log('Testing POST /api/todos...');
    res = await makeRequest('POST', '/api/todos', { title: 'Test Todo' });
    console.log(`Status: ${res.status}`);
    console.log(`Response: ${res.body}\n`);

    console.log('Testing GET /api/todos again...');
    res = await makeRequest('GET', '/api/todos');
    console.log(`Status: ${res.status}`);
    console.log(`Response: ${res.body}\n`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

test();
