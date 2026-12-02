const express = require('express');
const path = require('path');

const app = express();
const express = require('express');
const path = require('path');
const db = require('./db');  
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));

// Lets the shared header (views/partials/header.ejs) highlight the current page.
app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get('/', (req, res) => res.render('home'));
app.get('/home', (req, res) => res.redirect(301, '/'));
app.get('/about', (req, res) => res.render('about'));
app.get('/get-involved', (req, res) => res.render('get-involved'));
app.get('/donate', (req, res) => res.render('donate'));
app.get("/explore-map", (req, res) => {
  res.render("explore-map");
});

app.use(express.urlencoded({ extended: false }));
app.use(require('./fieldEntries'));    

app.get('/explore', (req, res) => res.render('explore'));
app.get('/contact', (req, res) => {
  const contact = {
    name: process.env.SRCA_CONTACT_NAME,
    role: process.env.SRCA_CONTACT_ROLE,
    email: process.env.SRCA_CONTACT_EMAIL
  };

  res.render('contact', { contact, inquiryPath: null });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`SR&C website is running at http://localhost:${port}`);
  });
}

app.post("/inquiry", (req, res) => {
    const { topic, name, email, message } = req.body;

    if (!topic || !name?.trim() || !email?.trim() || !message?.trim()) {
        return res.status(400).send("Please fill out all fields.");
    }

    res.send("Form reached the server. This test did not save the inquiry.");
});

// ← ADD: quick check that the website can reach the database
app.get('/health/db', async (req, res) => {
  try {
    const result = await db('pillar').count('* as total').first();
    res.send('Database connected. Pillars: ' + result.total);
  } catch (err) {
    console.error(err);
    res.status(500).send('Database connection failed');
  }
});

module.exports = app;