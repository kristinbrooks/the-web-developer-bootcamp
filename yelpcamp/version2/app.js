// ***** YelpCamp App *****

// express is a web framework for Node.js (https://www.npmjs.com/package/express)
let express = require('express');
let app = express();
// body-parser is Node.js body parsing middleware (https://www.npmjs.com/package/body-parser)
let bodyParser = require('body-parser');
// axios lets us make requests from the API (https://www.npmjs.com/package/axios)
const axios = require('axios');
// mongoose is to interact with MongoDB (https://mongoosejs.com/)
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/cat_app', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({extended: true}));

let campgrounds = [
  {
    name: 'Dead Horse Ranch State Park',
    image: 'https://www.outdoorproject.com/sites/default/files/styles/hero_image_desktop/public/features/_dsc7088.jpg?itok=1HJLQ1qm',
  },
  {
    name: 'Colossal Cave Mountain Park',
    image: 'https://colossalcave.com/wp-content/uploads/2016/09/CCMP-Camping500x333.jpg',
  },
  {name: 'Arcadia Campground', image: 'https://www.fs.usda.gov/Internet/FSE_MEDIA/fseprd746265.jpg'},
  {
    name: 'Dead Horse Ranch State Park',
    image: 'https://www.outdoorproject.com/sites/default/files/styles/hero_image_desktop/public/features/_dsc7088.jpg?itok=1HJLQ1qm',
  },
  {
    name: 'Colossal Cave Mountain Park',
    image: 'https://colossalcave.com/wp-content/uploads/2016/09/CCMP-Camping500x333.jpg',
  },
  {name: 'Arcadia Campground', image: 'https://www.fs.usda.gov/Internet/FSE_MEDIA/fseprd746265.jpg'},
  {
    name: 'Dead Horse Ranch State Park',
    image: 'https://www.outdoorproject.com/sites/default/files/styles/hero_image_desktop/public/features/_dsc7088.jpg?itok=1HJLQ1qm',
  },
  {
    name: 'Colossal Cave Mountain Park',
    image: 'https://colossalcave.com/wp-content/uploads/2016/09/CCMP-Camping500x333.jpg',
  },
  {name: 'Arcadia Campground', image: 'https://www.fs.usda.gov/Internet/FSE_MEDIA/fseprd746265.jpg'},
  {
    name: 'Dead Horse Ranch State Park',
    image: 'https://www.outdoorproject.com/sites/default/files/styles/hero_image_desktop/public/features/_dsc7088.jpg?itok=1HJLQ1qm',
  },
  {
    name: 'Colossal Cave Mountain Park',
    image: 'https://colossalcave.com/wp-content/uploads/2016/09/CCMP-Camping500x333.jpg',
  },
  {name: 'Arcadia Campground', image: 'https://www.fs.usda.gov/Internet/FSE_MEDIA/fseprd746265.jpg'}
];

// -------------------
//     GET ROUTES
// -------------------

app.get('/', function (req, res) {
  res.render('landing');
});

app.get('/campgrounds', function (req, res) {
  res.render('campgrounds', {campgrounds: campgrounds});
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
  campgrounds.push(newCampground);
  res.redirect('/campgrounds');
});

app.listen(3000, function () {
  console.log('The YelpCamp server has started.');
});
