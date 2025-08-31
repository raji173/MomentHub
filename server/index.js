import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

import postRoutes from './routes/posts.js';

dotenv.config();

const app = express();

// ✅ Apply middleware first
app.use(bodyParser.json({ limit: '30mb', extended: true }));
app.use(bodyParser.urlencoded({ limit: '30mb', extended: true }));
app.use(cors());

// ✅ Then register routes
app.use('/posts', postRoutes);

// ✅ Optional test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ✅ DB connection
const CONNECTION_URL =
  process.env.MONGO_URI ||
  'mongodb+srv://rajirajaram17:Raji1706@cluster0.d49lfuz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const PORT = process.env.PORT || 5000;
mongoose
  .connect(CONNECTION_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() =>
    app.listen(PORT, '0.0.0.0', () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    )
  )
  .catch((error) => console.error('❌ MongoDB connection error:', error.message));
