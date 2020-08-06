// Movie Search App

let express = require('express');
let app = express();
const axios = require('axios');

app.set('view engine', 'ejs');

app.get('/results', async (req, res, next) => {
  try {
    const response = await axios.get('http://www.omdbapi.com/?s=california&apikey=thewdb&');
    res.send(response.data.Search[0].Title);
  } catch (err) {
    console.log(err);
  }
});

app.listen(3000, function () {
  console.log('Movie Search App has started.')
});
