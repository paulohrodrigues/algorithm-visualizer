import express from 'express';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT ?? 4000;

app.get('/', (_req, res) => res.redirect('/algorithms.html'));
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}/algorithms.html`);
});
