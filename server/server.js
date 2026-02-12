import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware ,  requireAuth } from '@clerk/express';

import aiRoutes from './routes/aiRoutes.js';
import connectCloudinary from './configs/Cloudinary.js';

const app = express();
await connectCloudinary();
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware()); // IMPORTANT


app.get('/', (req, res) => res.send('Hello World mmm.....!'));

app.use('/api/ai', aiRoutes);

app.use(requireAuth())

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
