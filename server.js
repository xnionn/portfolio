const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// Resolve files relative to this script, regardless of the working directory.
const html = 'text/html; charset=utf-8';
const routes = new Map([
    ['/', [path.join(__dirname, 'views/index.html'), html]],
    ['/about', [path.join(__dirname, 'views/about.html'), html]],
    ['/contact', [path.join(__dirname, 'views/contact.html'), html]],
    ['/public/css/styles.css', [path.join(__dirname, 'public/css/styles.css'), 'text/css']],
    ['/public/fonts/DepartureMono-Regular.woff2', [
        path.join(__dirname, 'public/fonts/DepartureMono-Regular.woff2'), 'font/woff2'
    ]]
]);
const notFound = [path.join(__dirname, 'views/404.html'), html];

const server = http.createServer((req, res) => {
    const pathname = req.url.split('?')[0];
    const route = routes.get(pathname);
    const [file, contentType] = route ?? notFound;

    fs.readFile(file, (err, data) => {
        if (err) {
            console.error('Failed to read', file, err);
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Internal Server Error');
            return;
        }

        res.writeHead(route ? 200 : 404, { 'Content-Type': contentType });
        res.end(data);
    });
});

const port = process.env.PORT ?? 3000;
server.listen(port, () => {
    console.log(`Server listening on port ${server.address().port}`);
});
