import http from 'node:http';
import worker from '../dist/server/index.mjs';

const host = '127.0.0.1';
const port = Number(process.env.PORT || 8080);
http.createServer(async (req, res) => {
  try {
    const method = req.method || 'GET';
    const body = ['GET', 'HEAD'].includes(method) ? undefined : Buffer.concat(await Array.fromAsync(req));
    const response = await worker.fetch(new Request(new URL(req.url, `http://${host}:${port}`), {
      method, headers: Object.fromEntries(Object.entries(req.headers).filter(([, value]) => typeof value === 'string')), body
    }), process.env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(500, {'Content-Type': 'text/plain'});
    res.end('Local service error');
  }
}).listen(port, host, () => console.log(`StockLens: http://${host}:${port}`));
