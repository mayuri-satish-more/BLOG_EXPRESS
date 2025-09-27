
const express = require("express");
const app = express();
const exphbs = require('express-handlebars')
const port = 3000;
const path = require("path");

app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars')

app.use(express.static(path.join(__dirname, "static")))
app.use('/', require(path.join(__dirname, 'routes/blog.js')))

 app.listen(port, (req, res) => {
  console.log(`app listening at http://localhost:${port}`)
 })


 