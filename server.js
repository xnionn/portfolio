
const http = require('http'); 
const fs = require('fs');


const server = http.createServer((req, res) => {
    console.log(req.method, req.url);
    if (req.url === '/'){
        fs.readFile('views/index.html', (err, data) => {
            if (err){
                res.statusCode = 500;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Internal Server Error');
            } else {
                res.statusCode = 200; 
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(data);
            }
        });
    } else if (req.url === '/about'){
        fs.readFile('views/about.html', (err, data) => {
            if (err){
                res.statusCode = 500; 
                res.setHeader('Content-Type', 'text/plain');
                res.end('Internal Server Error');
            }else{
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(data);
            }
        })
    } else if (req.url === '/contact'){
        fs.readFile('views/contact.html', (err, data) => {
            if (err){
                res.statusCode = 500; 
                res.setHeader('Content-Type', 'text/plain');
                res.end('Internal Server Error');
            }else{
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(data);
            }
        })
    } else if (req.url === '/public/css/styles.css'){
        fs.readFile('public/css/styles.css', (err, data) => {
            if (err){
                res.statusCode = 500;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Internal Server Error');
            }
            else{
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/css');
                res.end(data);
            }
        })
    } else if (req.url === '/fonts/DepartureMono-Regular.woff2'){
        fs.readFile('public/fonts/DepartureMono-Regular.woff2', (err, data) => {
            if (err){
                res.statusCode = 500;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Internal Server Error');
            }
            else{
                res.statusCode = 200;
                res.setHeader('Content-Type', 'font/woff2');
                res.end(data);
            }
        })
    }else {
        fs.readFile('views/404.html', (err, data) => {
            if (err){
                res.statusCode = 500;
                res.setHeader('Content-Type', 'text/plain');
                res.end('Internal Server Error');
            } else {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(data);
            }
        })
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
});
