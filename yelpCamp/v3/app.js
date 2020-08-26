// ***** YelpCamp App *****

// -------------------
//     APP SETUP
// -------------------

let express = require('express'),
  app = express(),
  bodyParser = require('body-parser'),
  Campground = require('./models/campground'),
  mongoose = require('mongoose'),
  seedDB = require('./seeds');

seedDB();

mongoose.connect('mongodb://localhost:27017/yelp_camp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({extended: true}));


// Campground.create(
//   {
//     name : "Dead Horse Ranch State Park",
//     image : "https://www.outdoorproject.com/sites/default/files/styles/hero_image_desktop/public/features/_dsc7088.jpg",
//     description: 'This campground doesn\'t really contain dead horses.'
//   }, (err, campground) => {
//     if(err) {
//       console.log(err);
//     } else {
//       console.log('NEWLY CREATED CAMPGROUND');
//       console.log(campground);
//     }
//   });


// -------------------
//     GET ROUTES
// -------------------

app.get('/', (req, res) => {
  res.render('landing');
});

// INDEX ROUTE
app.get('/campgrounds', (req, res) => {
  Campground.find({}, (err, allCampgrounds) => {
    if (err) {
      console.log(err);
    } else {
      res.render('index', {campgrounds: allCampgrounds});
    }
  });
});

// NEW ROUTE
app.get('/campgrounds/new', (req, res) => {
  res.render('new');
});

// SHOW ROUTE
app.get('/campgrounds/:id', (req, res) => {
  Campground.findById(req.params.id, (err, foundCampground) => {
    if (err) {
      console.log(err);
    } else {
      res.render('show', {campground: foundCampground});
    }
  });
});


// -------------------
//    POST ROUTES
// -------------------

// CREATE ROUTE
app.post('/campgrounds', (req, res) => {
  let name = req.body.name;
  let image = req.body.image;
  let desc = req.body.description;
  let newCampground = {name: name, image: image, description: desc};

  Campground.create(newCampground, (err) => {
    if (err) {
      console.log(err);
    } else {
      res.redirect('/campgrounds');
    }
  });
});


// -------------------
//      SERVER
// -------------------

app.listen(3000, () => {
  console.log('The YelpCamp server has started.');
});
