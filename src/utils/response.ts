export const successResponse = (res, data) => {
  return res.status(200).json({
    status: 'success',
    data
  });
};

export const errorResponse = (res, message, statusCode = 500) => {
  return res.status(statusCode).json({
    status: 'error',
    message
  });
};
