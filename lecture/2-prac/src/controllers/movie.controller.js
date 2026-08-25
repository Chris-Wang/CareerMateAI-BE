const Movie = require('../models/movie.model');

const movies = [
  // {
  //   id: 1,
  //   title: 'Inception',
  //   description: 'A skilled thief steals secrets from dreams.',
  //   types: ['Sci-Fi'],
  //   averageRating: 4.5,
  //   reviews: [
  //     { id: 1, content: 'Amazing movie!', rating: 5 },
  //     { id: 2, content: 'Great visuals.', rating: 4 },
  //   ],
  // },
];
let nextMovieId = 1;
let nextReviewId = 1;

const createMovie = async (req, res, next) => {
  // data validation (valdation lib)
  const { title, description, types } = req.body;
  if (!title || !description || !Array.isArray(types) || types.length === 0) {
    return res.status(400).json({
      message: 'Title, description and types are required',
    });
  }
  // const movie = {
  //   id: nextMovieId++,
  //   title,
  //   description,
  //   types,
  //   averageRating: 0,
  //   reviews: [],
  // };
  // movies.unshift(movie);
  const movie = await Movie.create({ title, description, types });
  // new Movie()
  // save()
  res.status(201).json(movie);
};

const getAllMovies = async (req, res, next) => {
  // search
  const { keyword, sort, page = 1, limit = 10 } = req.query;
  const parsedPage = parseInt(page) || 1;
  const parsedLimit = parseInt(limit) || 10;
  // // shallow copy - deep copy
  // let filteredMovies = [...movies];

  const filter = {};
  if (keyword) {
    // query operator
    filter.$or = [
      {
        title: { $regex: keyword, $options: 'i' },
        description: { $regex: keyword, $options: 'i' },
      },
    ];
    // filteredMovies = filteredMovies.filter(
    //   (movie) =>
    //     movie.title.toLowerCase().includes(keyword.toLowerCase()) ||
    //     movie.description.toLowerCase().includes(keyword.toLowerCase()),
    // );
  }
  const sortOption = {};
  if (sort === 'rating') {
    // filteredMovies.sort((a, b) => a.averageRating - b.averageRating);
    sortOption.averageRating = 1;
  } else if (sort === '-rating') {
    // filteredMovies.sort((a, b) => b.averageRating - a.averageRating);
    sortOption.averageRating = -1;
  }

  // [0,1,2,3,4]
  // limit 2
  // page 2
  const startIndex = (parsedPage - 1) * parsedLimit;
  // const endIndex = startIndex + parsedLimit;

  const movies = await Movie.find(filter)
    .sort(sortOption)
    .skip(startIndex)
    .limit(parsedLimit)
    .exec();

  res.json(movies);
};

const getMovieById = (req, res, next) => {
  const { id } = req.params;
  const movie = movies.find((m) => m.id === Number(id));
  if (!movie) {
    return res.status(404).json({
      message: `movie ${id} not found`,
    });
  }
  res.json(movie);
};

const updateMovieById = (req, res, next) => {
  const { id } = req.params;
  const { title, description, types } = req.body;
  const movie = movies.find((m) => m.id === Number(id));
  if (!movie) {
    return res.status(404).json({
      message: `movie ${id} not found`,
    });
  }
  if (title) {
    movie.title = title;
  }
  if (description) {
    movie.description = description;
  }
  if (types) {
    if (!Array.isArray(types) || types.length === 0) {
      return res.status(400).json({
        message: 'Invalid types',
      });
    }
    movie.types = types;
  }
  res.json(movie);
};

const deleteMovieById = (req, res, next) => {
  const { id } = req.params;
  const index = movies.findIndex((m) => m.id === Number(id));
  if (index === -1) {
    return res.status(404).json({
      message: `movie ${id} not found`,
    });
  }
  movies.splice(index, 1);
  res.sendStatus(204);
};

const createMovieReview = async (req, res, next) => {
  const { id: movieId } = req.params;
  const { content, rating } = req.body;
  // parsedRating
  if (!content || !rating || Number(rating) < 1 || Number(rating) > 5) {
    return res.status(400).json({
      message: 'Content is required and rating must be between 1 and 5',
    });
  }
  // const movie = movies.find((m) => m.id === Number(movieId));
  const movie = await Movie.findById(req.params.id).exec();
  if (!movie) {
    return res.status(404).json({
      message: `movie ${movieId} not found`,
    });
  }
  const review = {
    // id: nextReviewId++,
    content,
    rating,
  };
  movie.reviews.push(review);
  // const ratingSum = movie.reviews.reduce((sum, r) => sum + r.rating, 0);
  // const averageRating = ratingSum / movie.reviews.length; // 0.111111111
  // const parsedAverageRating = parseFloat(averageRating.toFixed(2));
  // movie.averageRating = parsedAverageRating;
  await movie.save();
  // forEach, map, filter
  // movie.averageRating = +(
  //   movie.reviews.reduce((sum, r) => sum + r.rating, 0) / movie.reviews.length
  // ).toFixed(2);
  res.status(201).json(movie.reviews[movie.reviews.length - 1]);
};

const getMovieReviews = (req, res, next) => {
  const { id } = req.params;
  const movie = movies.find((m) => m.id === Number(id));
  if (!movie) {
    return res.status(404).json({
      message: `movie ${id} not found`,
    });
  }
  res.json(movie.reviews);
};

module.exports = {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovieById,
  deleteMovieById,
  createMovieReview,
  getMovieReviews,
};

// mongodb
