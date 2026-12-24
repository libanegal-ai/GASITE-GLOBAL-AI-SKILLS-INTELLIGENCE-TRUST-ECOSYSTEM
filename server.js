const http = require("http");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>GASITE — Global AI Skills Intelligence &amp; Trust Ecosystem</title>
  </head>
  <body>
    <h1>GASITE</h1>
    <p>Global AI Skills Intelligence &amp; Trust Ecosystem</p>
    <p>Building the Infrastructure for the Global AI Skills Economy.</p>
    <p>Developed by Axis Ledger Lab Ltd — United Kingdom</p>
  </body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, HOST, () => {
  console.log(`GASITE service listening on http://${HOST}:${PORT}`);
});
