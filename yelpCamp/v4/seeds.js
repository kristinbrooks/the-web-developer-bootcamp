// SEEDING THE DATABASE

// error driven development --- write some code that we want to work, get an error, then write
// some code to make the error go away --- keep doing that until it works

let mongoose = require('mongoose'),
  Campground = require('./models/campground'),
  Comment = require('./models/comment');

let data = [
  {
    name: 'Cloud\'s Rest',
    image: 'https://farm4.staticflickr.com/3795/10131087094_c1c0a1c859.jpg',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
  {
    name: 'Desert Mesa',
    image: 'https://farm6.staticflickr.com/5487/11519019346_f66401b6c1.jpg',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
  {
    name: 'Canyon Floor',
    image: 'https://farm1.staticflickr.com/189/493046463_841a18169e.jpg',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
];

// ***** code from lecture video *****
function seedDB() {
  //Remove all campgrounds
  Campground.deleteMany({}, function (err) {    // .remove was deprecated, need to make sure
    if (err) {                                  // everything keeps working right with this
      console.log(err);                         // replacement
    }
    console.log('removed campgrounds!');
    // add a few campgrounds
    data.forEach((seed) => {
      Campground.create(seed, (err, campground) => {
        if (err) {
          console.log(err);
        } else {
          console.log('added a campground');
          // create a comment
          Comment.create(
            {
              text: 'This place is great, but I wish there was internet.',
              author: 'Homer'
            }, (err, comment) => {
              if (err) {
                console.log(err);
              } else {
                campground.comments.push(comment);
                campground.save();
                console.log('created new comment');
              }
            });
        }
      });
    });
  });
}

// ***** code from lecture 330 note about breaking changes in MongoDB and Mongoose *****
// function seedDB() {
//   //Remove all campgrounds
//   Campground.remove({}, function (err) {
//     if (err) {
//       console.log(err);
//     }
//     console.log('removed campgrounds!');
//     Comment.remove({}, function (err) {
//       if (err) {
//         console.log(err);
//       }
//       console.log('removed comments!');
//       //add a few campgrounds
//       data.forEach(function (seed) {
//         Campground.create(seed, function (err, campground) {
//           if (err) {
//             console.log(err);
//           } else {
//             console.log('added a campground');
//             //create a comment
//             Comment.create(
//               {
//                 text: 'This place is great, but I wish there was internet',
//                 author: 'Homer',
//               }, function (err, comment) {
//                 if (err) {
//                   console.log(err);
//                 } else {
//                   campground.comments.push(comment);
//                   campground.save();
//                   console.log('Created new comment');
//                 }
//               });
//           }
//         });
//       });
//     });
//   });
//   //add a few comments
// }

module.exports = seedDB;
