const express = require("express");
const path = require("path");
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', 'views');

app.get('/', (req, res) => {
  fs.readdir('./tasks', (err, files) => {
    if (err) {
      console.log(err);
    }
    res.render('index', { files });
  })
});

app.post('/create', (req, res) => {
  fs.writeFile(`./tasks/${req.body.title.split(' ').join('')}.txt`, req.body.description, (err) => {
    if (err) console.log(err);
    res.redirect('/');
  })
});

app.get('/tasks/:filename', (req, res) => {
  fs.readFile(`./tasks/${req.params.filename}`, 'utf-8', (err, fileData) => {
    if(err) console.log(err);
    res.render('task', { filename: req.params.filename, fileData });
  })
});

app.get('/edit/:filename', (req, res) => {
  fs.readFile(`./tasks/${req.params.filename}`, 'utf-8', (err, fileData) => {
    if(err) console.log(err);
    res.render('edit', { filename: req.params.filename, fileData });
  });
});

app.post('/edit', (req, res) => {
  fs.rename(`./tasks/${req.body.oldTitle}`, `./tasks/${req.body.newTitle}`, (err) => {
    if (err) console.log(err);
    res.redirect('/');
  })
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
})