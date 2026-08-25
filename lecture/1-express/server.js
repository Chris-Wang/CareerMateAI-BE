// Commonjs
const express = require('express');

const m1 = (req, res, next) => {
  console.log('m1');
  next();
};

const m2 = (req, res, next) => {
  console.log('m2');
  next();
};

const m3 = (req, res, next) => {
  console.log('m3');
  next();
};

const m4 = (req, res, next) => {
  console.log('m4');
  next();
};
const app = express();
// global middleware
// chunk

app.use(express.json());

app.use(m1);
app.use(m2);

/**
 * 从请求中获取数据的方式
 * 1. route params.    GET, PUT/PATCH, DELETE
 *    /movies/:movieId
 * 2. query params.    GET. -> Filtering
 *    /movies?title=xxxx&rating=xxx
 * 3. body             PUT/PATCH, POST
 *    req.body
 *
 * 4. headers
 *    authentication {token}
 */

// resource -> REST

// mini app -> movieApp -> movieRouter
const movieRouter = express.Router();

// app.{method}(pathname, route handler = middleware)
movieRouter.get('/:id/:name', m3, (req, res) => {
  // const {id, name} = req.params;
  // kebab-case, snake_case, camelCase
  const { title, rating } = req.query;
  res.send({
    params: req.params,
    query: {
      title,
      rating,
    },
    number: 123,
  });
});
// app.put()
// app.delete()
// trailing / -> /home/ === /home
movieRouter.post('/', (req, res) => {
  // res.send({ body: req.body });
  // res.send(<h1>hello</h1>);
  // res.json({ body: req.body });
  res.status(201).json({ body: req.body });
  // res.sendStatus(204);
});

app.use('/movies', movieRouter);

app.get('/middleware', m4, (req, res, next) => {
  // try {
  // throw new Error('error!!!');
  // } catch (e) {
  //   next(e);
  //   return;
  // }
  res.json({
    okay: true,
  });
});

app.use((error, req, res, next) => {
  console.log(error);
  res.status(500).json({
    error: 'something went wrong',
  });
});

app.listen(3000, () => {
  console.log('server listening on port 3000');
});

// middlware
// function
// req, res, next

// request ->  [m1,m2,m3,m4,...]   -> response
//.     middleware chain

// error middleware (chain)
// statucode: 500, body: {message: "something went wrong"}
// (error, req, res, next)

// module.exports = {}
// exports.xxx = func

// esmodule
// import xxx from '';
