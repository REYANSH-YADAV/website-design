const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const rootDir = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const projects = [
  { title: 'Northstar Finance', description: 'A modern fintech landing experience with clear messaging and strong visual hierarchy.', stack: 'React, Node.js' },
  { title: 'Atlas Health', description: 'A patient-first portal focused on calm navigation and accessible interactions.', stack: 'HTML, CSS, Express' },
  { title: 'Nova Labs', description: 'A product marketing website with modular content sections and smooth storytelling.', stack: 'Vue, Node.js' },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function serveStaticFile(res, filePath) {
  const extension = path.extname(filePath);
  const contentType = MIME_TYPES[extension] || 'application/octet-stream';

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/projects') {
    sendJson(res, 200, projects);
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/contact') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        console.log('Contact message received:', parsed);
        sendJson(res, 200, { message: `Thanks ${parsed.name || 'there'}! We will be in touch soon.` });
      } catch (error) {
        sendJson(res, 400, { message: 'Invalid payload.' });
      }
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/') {
    serveStaticFile(res, path.join(rootDir, 'index.html'));
    return;
  }

  const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
  const filePath = path.join(rootDir, requestedPath);

  if (filePath.startsWith(rootDir)) {
    serveStaticFile(res, filePath);
    return;
  }

  res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Forbidden');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
