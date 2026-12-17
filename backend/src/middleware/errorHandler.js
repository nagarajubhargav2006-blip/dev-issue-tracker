const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      message: 'Invalid identifier',
      field: error.path,
    });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation failed',
      errors: Object.values(error.errors).map(({ path, message }) => ({
        field: path,
        message,
      })),
    });
  }

  const status = error.status === 404 ? 404 : 500;
  res.status(status).json({
    message: status === 404 ? error.message : 'Internal server error',
  });
};

module.exports = { errorHandler, notFound };
