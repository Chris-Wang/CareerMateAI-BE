const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  if (req.url === '/') {
    // try {
    // } catch() {
    // throw, next
    // }
    res.end('<h1>About</h1>');

    return;
  } else {
    res.end('hello');
  }
});

// port to port
server.listen(3000, () => {
  console.log('Server listening on port 3000');
});

// /*
