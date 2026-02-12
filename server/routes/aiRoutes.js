import express from 'express';

import { generateArticle, generateBlogTitle, generateImage, removeImageBackground } from '../controllers/aiControllers.js';
import { auth } from '../middlewares/auth.js';
import { upload } from '../configs/multer.js';

const aiRoutes = express.Router();


aiRoutes.post('/generate-article',auth, generateArticle);
aiRoutes.post('/generate-blog-title',auth, generateBlogTitle);
aiRoutes.post('/generate-image',auth, generateImage);
aiRoutes.post('/remove-image-background',upload.single('image'),auth, removeImageBackground);
aiRoutes.post('/generate-image',auth, generateImage);
export default aiRoutes


