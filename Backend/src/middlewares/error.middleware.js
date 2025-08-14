export const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack); // Log error untuk debugging

  // Menggunakan status code dari error jika ada, jika tidak 500
  const statusCode = err.statusCode || 500;

  // Menggunakan pesan dari error jika ada, jika tidak 'Internal Server Error'
  const message = err.message || 'Terjadi kesalahan pada server.';

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
  });
};