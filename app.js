const { createServer } = require('http');
const next = require('next');

process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.PORT = process.env.PORT || '3000';
process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';

const port = Number(process.env.PORT);
const hostname = process.env.HOSTNAME;
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    handle(req, res);
  }).listen(port, hostname, () => {
    console.log(`ZyncWeb Solutions is running on http://${hostname}:${port}`);
  });
});
