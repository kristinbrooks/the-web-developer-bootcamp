// ***** Secret Page Code Along *****

// APP SETUP
let express = require('express'),
  bodyParser = require('body-parser'),
  localStrategy = require('passport-local'),
  mongoose = require('mongoose'),
  passport = require('passport'),
  passportLocalMongoose = require('passport-local-mongoose'),
  User = require('./models/user');

mongoose.connect('mongodb://localhost:27017/auth_demo_app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));

let app = express();

app.set('view engine', 'ejs');
// can write this way instead of with separate require and use lines
app.use(require('express-session')({
  // secret is used to encode and decode the sessions
  secret: 'Poor Boudi with her inflatible neck ring',
  resave: false,
  saveUninitialized: false,
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(express.static(__dirname + '/public'));

// encodes the data, serializes it, and puts it back in the session
passport.serializeUser(User.serializeUser());
// reads the session, takes the encoded data, and decodes it
passport.deserializeUser(User.deserializeUser());

// ROUTES
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/secret', (req, res) => {
  res.render('secret');
});

// SERVER
app.listen(3000, () => {
  console.log('Server has started...');
});
