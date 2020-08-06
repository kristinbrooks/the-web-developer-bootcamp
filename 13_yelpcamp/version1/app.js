let express = require('express');
let app = express();
const axios = require('axios');
app.set('view engine', 'ejs');

app.get('/', function (req, res) {
  res.render('landing');
});

app.get('/campgrounds', function (req, res) {
  let campgrounds = [
    {name: 'Dead Horse Ranch State Park', image: 'https://www.outdoorproject.com/sites/default/files/styles/hero_image_desktop/public/features/_dsc7088.jpg?itok=1HJLQ1qm'},
    {name: 'Colossal Cave Mountain Park', image: 'https://colossalcave.com/wp-content/uploads/2016/09/CCMP-Camping500x333.jpg'},
    {name: 'Arcadia Campground', image: 'https://www.fs.usda.gov/Internet/FSE_MEDIA/fseprd746265.jpg'}
  ]
  res.render('campgrounds', {campgrounds: campgrounds});
});


app.listen(3000, function () {
  console.log('The YelpCamp server has started.');
});
