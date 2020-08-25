// Embedded Data Examples

let mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/blog_demo', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to DB!'))
  .catch(error => console.log(error.message));

// USER - email, name
let userSchema = new mongoose.Schema({
  email: String,
  name: String,
});
let User = mongoose.model('User', userSchema);

// POST - title, content
let postSchema = new mongoose.Schema({
  title: String,
  content: String,
});
let Post = mongoose.model('Post', postSchema);


// Make User
let newUser = new User({
  email: 'charlie@brown.edu',
  name: 'Charlie Brown',
});
newUser.save((err, user) => {
  if (err) {
    console.log(err);
  } else {
    console.log(user);
  }
});

// Make New Post
let newPost = new Post({
  title: 'Reflections on Apples',
  content: 'They are delicious.'
});
newPost.save((err, post) => {
  if (err) {
    console.log(err);
  } else {
    console.log(post);
  }
});

// Now we can make a User and a Post, but currently they have nothing to do with one another ---
// we want the User to own the Post/s --- a one:many relationship
