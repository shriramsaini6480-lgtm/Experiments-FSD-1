const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
        <html>
            <head><title>Node.js HTTP Server</title></head>
            <body>
                <h1>Welcome to Node.js HTTP Server</h1>
                <p>Experiment 3: Basic HTTP Server</p>
            </body>
        </html>
    `);
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});