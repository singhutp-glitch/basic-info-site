const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res) => {
    const path = req.url;
    let filepath;
    let code = 200;

    switch(path){
        case '/':
            filepath = 'index.html';
            break;
        case '/about':
            filepath = 'about.html';
            break;
        case '/contact-me':
            filepath = 'contact-me.html';
            break;
        default:
            filepath = '404.html';
            code = 404;
    }

    fs.readFile(filepath,(err,data) => {
        if(err){
            res.writeHead(500);
            res.end('Server Error!');
        }

        res.writeHead(code,{'Content-type':'text/html'});
        res.end(data);
})
});

server.listen(8080);