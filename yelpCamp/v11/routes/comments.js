// *** COMMENTS ROUTES ***

let express = require('express'),
  router = express.Router({mergeParams: true}),
  Campground = require('../models/campground'),
  Comment = require('../models/comment'),
  middleware = require('../middleware');
// index.js is a special filename --- if you require a directory but don't specify a file it will
// automatically require index.js;

// NEW
router.get('/new', middleware.isLoggedIn, (req, res) => {
  Campground.findById(req.params.id, (err, campground) => {
    if (err) {
      console.log(err);
      req.flash('error', 'Something went wrong');
      res.redirect('back');
    } else {
      res.render('comments/new', {campground: campground});
    }
  });
});

// CREATE
router.post('/', middleware.isLoggedIn, (req, res) => {
  Campground.findById(req.params.id, (err, campground) => {
    if (err) {
      console.log(err);
      req.flash('error', 'Something went wrong');
      res.redirect('/campgrounds');
    } else {
      Comment.create(req.body.comment, (err, comment) => {
        if (err) {
          console.log(err);
          req.flash('error', 'Something went wrong')
        } else {
          comment.author.id = req.user._id;
          comment.author.username = req.user.username;
          comment.save();
          campground.comments.push(comment);
          campground.save();
          // req.flash('info', 'Successfully added a comment!');
          req.flash('success', 'Successfully added a comment!');
          res.redirect('/campgrounds/' + campground._id);
        }
      });
    }
  });
});

// EDIT
router.get('/:comment_id/edit', middleware.checkCommentOwnership, (req, res) => {
  Comment.findById(req.params.comment_id, (err, foundComment) => {
    if (err) {
      console.log(err);
      req.flash('error', 'Something went wrong');
      res.redirect('back');
    } else {
      res.render('comments/edit', {campground_id: req.params.id, comment: foundComment});
      // req.params.id refers to the campground id because of how we set it up on line 78 in app.js
    }
  });
});

// UPDATE
router.put('/:comment_id', middleware.checkCommentOwnership, (req, res) => {
  Comment.findByIdAndUpdate(req.params.comment_id, req.body.comment, (err, updatedComment) => {
    if (err) {
      console.log(err);
      req.flash('error', 'Something went wrong');
      res.redirect('back');
    } else {
      res.redirect('/campgrounds/' + req.params.id);
    }
  });
});

// DESTROY
router.delete('/:comment_id', middleware.checkCommentOwnership, (req, res) => {
  Comment.findByIdAndRemove(req.params.comment_id, (err) => {
    if (err) {
      req.flash('error', 'Something went wrong');
      console.log(err);
      res.redirect('back');
    } else {
      // req.flash('warning', 'Comment deleted')
      req.flash('error', 'Comment deleted')
      res.redirect('/campgrounds/' + req.params.id);
    }
  });
});

module.exports = router;
