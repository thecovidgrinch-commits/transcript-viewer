const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();

app.use(cors({ origin: '*' }));

app.get('/fetch', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send('No URL provided.');
  try {
    const response = await fetch(url);
    const contentType = response.headers.get('content-type') || 'text/html';
    res.setHeader('Content-Type', contentType);
    response.body.pipe(res);
  } catch (err) {
    res.status(500).send('Failed to fetch: ' + err.message);
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Running'));
