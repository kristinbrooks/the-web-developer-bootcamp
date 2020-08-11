// ***** YelpCamp App *****

// express is a web framework for Node.js (https://www.npmjs.com/package/express)
// body-parser is Node.js body parsing middleware (https://www.npmjs.com/package/body-parser)
// axios lets us make requests from the API (https://www.npmjs.com/package/axios)
// mongoose is to interact with MongoDB (https://mongoosejs.com/)
let express    = require('express'),
    app        = express(),                     // separating by commas and lining up equals is a
    bodyParser = require('body-parser');     // common stylistic choice, no difference functionally
const axios    = require('axios'),
    mongoose   = require('mongoose');

mongoose.connect('mongodb://localhost:27017/yelp_camp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({extended: true}));


// -------------------
//    SCHEMA SETUP
// -------------------
let campgroundSchema = new mongoose.Schema({
  name: String,
  image: String
});

let Campground = mongoose.model('campground', campgroundSchema);

// Campground.create({
//     name: 'Arcadia Campground',
//     image: 'https://www.fs.usda.gov/Internet/FSE_MEDIA/fseprd746265.jpg',
//   }, (err, campground) => {
//     if(err) {
//       console.log(err);
//     } else{
//       console.log('NEWLY CREATED CAMPGROUND:');
//       console.log(campground);
//   }
//   });


// -------------------
//     GET ROUTES
// -------------------

app.get('/', function (req, res) {
  res.render('landing');
});

app.get('/campgrounds', function (req, res) {
  // get all campgrounds from DB
  Campground.find({}, (err, allCampgrounds) => {
    if(err) {
      console.log(err);
    } else {
      res.render('campgrounds', {campgrounds: allCampgrounds});    // first variable,
      // 'campgrounds', is the same campgrounds variable on the campgrounds page, but now the second
      // variable, 'allCampgrounds', isn't from an array any more, it is defined above in the
      // callback function of .find
    }
  });
});

app.get('/campgrounds/new', (req, res) => {
  res.render('new');
});


// -------------------
//    POST ROUTES
// -------------------

app.post('/campgrounds', (req, res) => {
  let name = req.body.name;
  let image = req.body.image;
  let newCampground = {name: name, image: image};
  // Create a new campground and save to DB
  Campground.create(newCampground, (err, newlyCreated) => {
    if(err) {
      console.log(err);
    } else {
      res.redirect('/campgrounds');
    }
  });
});

app.listen(3000, function () {
  console.log('The YelpCamp server has started.');
});
