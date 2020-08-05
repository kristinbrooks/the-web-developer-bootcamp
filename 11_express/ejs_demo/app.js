// EJS Demo

let express = require('express');
let app = express();
// can write as:
// let app = require('express')();
// this is less common though, usually it's done the way we're doing it

app.get('/', function(req, res) {
  res.render('home.ejs');   // sends the exact same page every time
});

app.get('/fallinlovewith/:thing', function (req, res) {
  let thing = req.params.thing;
  res.render('love.ejs', {thingVar: thing});  // sends thing to thingVar in the template love.ejs
});

app.get('/posts', function(req, res) {
  let posts = [
    {title: 'Post1', author: 'Suzie'},
    {title: 'My adorable pet bunny', author: 'Charlie'},
    {title: 'Can you believe this pomsky?', author: 'Colt'},
  ]
  res.render('posts.ejs', {posts: posts});
});


app.listen(3000, function() {
  console.log('Server is listening!!!')
});
