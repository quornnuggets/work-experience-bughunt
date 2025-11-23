// Node/Express mock with intentionally bad behaviours
const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/send', (req, res) => {
  // No validation, returns 200 even on error with weird payload
  if (!req.body || !req.body.n) {
    return res.status(200).json({ ok: false, msg: 'Missing name' });
  }
  // Randomly return different shapes
  if (Math.random() < 0.5) return res.json({ success: 'yes' });
  if (Math.random() < 0.5) return res.json({ result: true });
  return res.status(500).send('Server meltdown');
});

app.listen(3000, () => console.log('Shitty mock server running on port 3000'));
