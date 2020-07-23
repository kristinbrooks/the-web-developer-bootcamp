let movieDb = [
  {
    title: 'Silence of the Lambs',
    rating: 8.6,
    watched: true
  },
  {
    title: 'Knives Out',
    rating: 7.9,
    watched: true
  },
  {
    title: 'The Wretched',
    rating: 5.8,
    watched: false
  },
  {
    title: 'Inception',
    rating: 8.8,
    watched: true
  },
  {
    title: 'Human Capital',
    rating: 6.4,
    watched: false
  },
  {
    title: 'Archive',
    rating: 6.3,
    watched: false
  },
  {
    title: 'Parasite',
    rating: 8.6,
    watched: true
  }
]

function haveSeenMovie(movie){
  let seen;
  if(movie.watched){
    return 'seen';
  }
  return 'not seen';
}

function printMovieDb(movieDb){
  movieDb.forEach(function(movie){
    console.log('You have ' + haveSeenMovie(movie) + ' "' + movie.title + '" - ' + movie.rating + ' stars' )
  });
}

printMovieDb(movieDb);
