// server.js
import express from 'express';
import path from 'path';

const app = express();
const distPath = process.argv[2];

if (!distPath) {
  console.error('Missing dist path');
  process.exit(1);
}

app.use(express.static(distPath));

// Express 5 兼容写法
app.get(/.*/, (_, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Web server running at http://127.0.0.1:${PORT}`);
});
