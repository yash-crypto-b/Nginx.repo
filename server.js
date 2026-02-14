const http = require("http");
const fs = require("fs");
const path = require("path");
const port = 3000;

const server = http.createServer((request, response) => {
   
   const filepath = path.join(__dirname, request.url === '/' ? "index.html" : request.url);
   
   const extName = String(path.extname(filepath).toLowerCase());
   
   const mimeType = {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'text/javascript',
   };
   
   const contentType = mimeType[extName] || 'application/octet-stream';
   
   fs.readFile(filepath, (err, content) => {
      if (err) {
         if (err.code === "ENOENT") {
           
            response.writeHead(404, {"Content-Type": "text/html"});
           
            response.end("404: File doesn't exist");
         } else {
         
            response.writeHead(500, {"Content-Type": "text/html"});
            response.end("500: Internal Server Error");
         }
      } else {
         response.writeHead(200, {'Content-Type': contentType});
         response.end(content, 'utf-8');
      }
   });
});

server.listen(port, () => {
   console.log(`Server is running at port ${port}`);
});