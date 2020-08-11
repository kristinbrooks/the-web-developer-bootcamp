// RESTful Blog App

let express    = require('express'),
    app        = express(),
    bodyParser = require('body-parser');
const mongoose = require('mongoose');


// -------------------
//     APP CONFIG
// -------------------

mongoose.connect('mongodb://localhost:27017/restful_blog_app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));


app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended: true}));


// ---------------------
// MONGOOSE/MODEL CONFIG
// ---------------------

let blogSchema = new mongoose.Schema({
  title: String,
  image: String,
  body: String,
  created: {type: Date, default: Date.now}
});

let BlogPost = mongoose.model('BlogPost', blogSchema);


// -------------------
//   RESTFUL ROUTES
// -------------------


// -------------------
//      SERVER
// -------------------

app.listen(3000, () => {
  console.log('Server is running.');
});
