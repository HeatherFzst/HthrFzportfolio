const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf'
};

const liveReloadScript = `
<script id="__live_reload_script">
(() => {
  const es = new EventSource('/__live_reload');
  es.onmessage = (e) => {
    try {
      const data = JSON.parse(e.data);
      if (data.type === 'css') {
        const links = document.querySelectorAll('link[rel="stylesheet"]');
        links.forEach(link => {
          const href = new URL(link.href);
          href.searchParams.set('_lr', Date.now());
          link.href = href.href;
        });
      } else {
        window.location.reload();
      }
    } catch (_) {
      window.location.reload();
    }
  };
})();
</script>
`;

const sseClients = [];

// Watch project directory for changes
let reloadTimeout = null;
try {
  fs.watch(__dirname, { recursive: true }, (eventType, filename) => {
    if (!filename || filename.includes('.git') || filename.includes('node_modules')) return;
    clearTimeout(reloadTimeout);
    reloadTimeout = setTimeout(() => {
      const isCss = filename.endsWith('.css');
      const payload = JSON.stringify({ type: isCss ? 'css' : 'reload', file: filename });
      sseClients.forEach(client => {
        try {
          client.write(`data: ${payload}\n\n`);
        } catch (_) {}
      });
    }, 80);
  });
} catch (err) {
  console.warn('fs.watch warning:', err.message);
}

const server = http.createServer((req, res) => {
  let reqUrl = req.url.split('?')[0];

  // SSE endpoint for live reload
  if (reqUrl === '/__live_reload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    sseClients.push(res);
    req.on('close', () => {
      const idx = sseClients.indexOf(res);
      if (idx !== -1) sseClients.splice(idx, 1);
    });
    return;
  }

  if (reqUrl === '/') reqUrl = '/index.html';

  let filePath;
  try {
    filePath = path.resolve(__dirname, decodeURIComponent(reqUrl).replace(/^[\/\\]+/, ''));
  } catch (_) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('400 Bad Request');
  }
  // Impide salir de la carpeta del proyecto (../, %2e%2e/, etc.)
  if (filePath !== __dirname && !filePath.startsWith(__dirname + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('403 Forbidden');
  }
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      let finalContent = content;
      if (ext === '.html') {
        const htmlStr = content.toString('utf-8');
        finalContent = htmlStr.includes('</body>')
          ? htmlStr.replace('</body>', `${liveReloadScript}</body>`)
          : htmlStr + liveReloadScript;
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(finalContent);
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[Live Server] Running at http://127.0.0.1:${PORT}/ with Live Reload active!`);
});
