// ***** Secret Page Code Along *****

// APP SETUP
let express = require('express'),
  bodyParser = require('body-parser'),
  mongoose = require('mongoose');

let app = express();

mongoose.connect('mongodb://localhost:27017/auth_demo_app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));

app.set('view engine', 'ejs');
app.use(express.static(__dirname + '/public'));

// ROUTES
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/secret', (req, res) => {
  res.render('secret');
});

// SERVER
app.listen(3000, () => {
  console.log('Server has started');
});
