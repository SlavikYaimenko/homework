const http = require('http');
const { calculate } = require('./calc');
const { fileOperation } = require('./file');
const { parse } = require('url');

const routes = {
    "/calc": calculate,
    "/fs": fileOperation,
};

const app = http.createServer(async (req, res) => {
    const { url, method } = req;
    const { pathname, query } = parse(url, true);
    if (method !== 'GET') {
        res.writeHead(405, { "Content-Type": "text/html" });
        res.end("Method not allowed");
        return;
    }

    const handler = routes[pathname];
    if (!handler) {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("Not found");
      
      return;
    }

    const result = await handler(query);
    res.writeHead(result.statusCode, { "Content-Type": "text/html" });
    res.end(String(result.result));
});

module.exports = app;