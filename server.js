const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Default to style-guide.html
  let filePath = req.url === '/' ? '/style-guide.html' : req.url;
  filePath = path.join(__dirname, filePath);

  // Get file extension
  const ext = path.extname(filePath);
  let contentType = 'text/html';
  
  if (ext === '.css') contentType = 'text/css';
  if (ext === '.js') contentType = 'application/javascript';
  if (ext === '.json') contentType = 'application/json';

  // Read file
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - File Not Found</h1>');
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║     KodNest Premium Build System - Design Guide            ║
╚════════════════════════════════════════════════════════════╝

✓ Server running on http://localhost:${PORT}
✓ Open your browser and visit: http://localhost:${PORT}

Press CTRL+C to stop the server
`);
});
