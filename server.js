import chalk from 'chalk';
const http = require('http'); 
const fs = require('fs');


const server = http.createServer((req, res) => {
    console.log(req.method, req.url);
    if (req.url === '/'){
        res.statusCode = 200;
        res.setHeader('Content-type', 'text/html');
        res.end('<h1>Home</h1><p>Welcome to the home page!</p>');
    }else if (req.url === '/about'){
        res.statusCode = 200;
        res.setHeader('Content-type', 'text/html');
        res.end('<h1>About</h1><p>This is the about page.</p>');
    }else if (req.url === '/contact'){
        res.statusCode = 200;
        res.setHeader('Content-type', 'text/html');
        res.end('<h1>Contact</h1><p>Contact us at contact@example.com</p>');
    }else {
        res.statusCode = 404;
        res.setHeader('Content-type', 'text/plain');
        res.end('404 - Page not found');
    }
    
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(chalk.green(`server is running on http://localhost:${PORT}`)));
})



