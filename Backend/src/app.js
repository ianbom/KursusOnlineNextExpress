import express from 'express';
import 'dotenv/config'; // Memuat variabel dari .env
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import categoryRoutes from './routes/category.routes.js';
import courseRoutes from './routes/course.routes.js';
import courseItemRoutes from './routes/course-item.routes.js';
import profileRoutes from './routes/profile.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { authenticateToken, authorizeRole } from './middlewares/auth.middleware.js';
import transactionRoutes from './routes/transaction.routes.js'
import cors from 'cors'

const app = express();

// Middleware untuk parsing body JSON
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rute Publik
app.get('/', (req, res) => {
  res.send('API Platform Kursus Online');
});

// Rute Autentikasi
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes)
app.use('/api/category', categoryRoutes);
app.use('/api/course', courseRoutes);
app.use('/api/courseItem', courseItemRoutes);
app.use('/api/transaction', transactionRoutes);
app.use('/api/profile', profileRoutes);

app.get('/api/profile', authenticateToken, (req, res) => {
  
  res.json({ message: `Selamat datang di profil Anda!`, user: req.user });
});


app.get('/api/admin/dashboard', authenticateToken, authorizeRole(['ADMIN']), (req, res) => {
  res.json({ message: 'Selamat datang di Dashboard Admin!' });
});


app.get('/api/my-courses', authenticateToken, authorizeRole(['USER']), (req, res) => {
  res.json({ message: 'Ini adalah daftar kursus Anda.' });
});


app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});