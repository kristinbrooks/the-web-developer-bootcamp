// This is a very basic app to introduce writing routes. It will have three different get requests
// that will each result in a different response.

let express = require('express');
let app = express();

// ROUTES
// '/' => 'Hi There!'
app.get('/', function (req, res) {   // params: (url, callback function(request, response){})
  // req and res are objects
  // req contains all the info about the request that was made, that triggered this route
  // res contains all the information we're going to respond with
  res.send('Hi There!');
});

// '/bye' => 'Goodbye!'
app.get('/bye', function(req, res) {
  res.send('Goodbye!');
});

// '/dog' => 'MEOW!'
app.get('/dog', function(req, res) {
  res.send('MEOW!');
  console.log('Someone made a request to /dog');  // This will show up in the Node console
});                                               // Can trigger from browser, Postman, etc.

// Tell Express to listen for requests (start server)
app.listen(3000, function(){    // app.listen(port, hostname, backlog, callback)
  console.log('Server has started on port 3000!!!');
});
