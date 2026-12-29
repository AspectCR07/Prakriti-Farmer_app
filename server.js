'use strict';

const path = require('node:path');
const express = require('express');
const { stateCrops, issues, diseases } = require('./lib/data');
const { getAdvice } = require('./lib/advice');

const app = express();

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', { stateCrops, issues, diseases });
});

app.get('/api/advice', (req, res) => {
  const advice = getAdvice(req.query);
  if (!advice) {
    return res.status(400).json({ error: 'Choose a valid state, crop and soil issue.' });
  }
  res.json(advice);
});

app.use((req, res) => {
  res.status(404).type('text').send('Page not found');
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, (error) => {
    if (error) {
      console.error(`Could not start the server: ${error.message}`);
      process.exit(1);
    }
    console.log(`Prakriti is running at http://localhost:${port}`);
  });
}

module.exports = app;
