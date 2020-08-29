// *** CAMPGROUND ROUTES ***

let express = require('express'),
  router = express.Router(),
  Campground = require('../models/campground');

// INDEX
router.get('/', (req, res) => {
  Campground.find({}, (err, allCampgrounds) => {
    if (err) {
      console.log(err);
    } else {
      res.render('campgrounds/index', {campgrounds: allCampgrounds});
    }
  });
});

// NEW
router.get('/new', isLoggedIn, (req, res) => {
  res.render('campgrounds/new');
});

// CREATE
router.post('/', isLoggedIn, (req, res) => {
  let name = req.body.name;
  let image = req.body.image;
  let desc = req.body.description;
  let author = {
    id: req.user._id,
    username: req.user.username,
  };
  let newCampground = {name: name, image: image, description: desc, author: author};

  Campground.create(newCampground, (err) => {
    if (err) {
      console.log(err);
    } else {
      res.redirect('/campgrounds');
    }
  });
});

// SHOW
router.get('/:id', (req, res) => {
  Campground.findById(req.params.id).populate('comments').exec((err, foundCampground) => {
    if (err) {
      console.log(err);
    } else {
      res.render('campgrounds/show', {campground: foundCampground});
    }
  });
});

// EDIT
router.get('/:id/edit', checkCampgroundOwnership, (req, res) => {
  // only gets here if checkCampgroundOwnership was true and went to next()
  Campground.findById(req.params.id, (err, foundCampground) => {
    res.render('campgrounds/edit', {campground: foundCampground});
  });
});


// UPDATE
router.put('/:id', checkCampgroundOwnership, (req, res) => {
  // find and update the correct campground
  Campground.findByIdAndUpdate(req.params.id, req.body.campground, (err, updatedCampground) => {
    if (err) {
      res.redirect('/campgrounds');
    } else {
      res.redirect('/campgrounds/' + updatedCampground._id);
    }
  });
  // redirect to the campground's show page
});

// DESTROY
// *** this route was the one done by Colt in the lecture
// router.delete('/:id', (req, res) => {
//   Campground.findByIdAndRemove(req.params.id, (err) => {
//     if (err) {
//       res.redirect('/campgrounds');
//     } else {
//       res.redirect('/campgrounds');
//     }
//   })
// });

// *** this route was provided in Lecture 358 by Ian to go with the pre-hook in the campground
// model so that associated comments will be removed from the database when campgrounds are deleted
router.delete('/:id', checkCampgroundOwnership, async (req, res) => {
  try {
    let foundCampground = await Campground.findById(req.params.id);
    await foundCampground.remove();
    res.redirect('/campgrounds');
  } catch {
    console.log(error.message);
    res.redirect('/campgrounds');
  }
});


// -------------------
//    MIDDLEWARE
// -------------------

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
}

function checkCampgroundOwnership(req, res, next) {
  // is there a user logged in
  if (req.isAuthenticated()) {
    Campground.findById(req.params.id, (err, foundCampground) => {
      if (err) {
        res.redirect('back');     // takes user back to the previous page they were on
      } else {
        // does user own campground?
        // foundCampground.author.id is a mongoose object and req.user._id is a string --- this
        // is why we can't just compare them with === or == in the if statement
        if (foundCampground.author.id.equals(req.user._id)) { // .equals is mongoose method for this
          next();
        } else {
          res.redirect('back');
        }
      }
    });
  } else {
    // if not, redirect
    res.redirect('back');
  }
}

module.exports = router;
