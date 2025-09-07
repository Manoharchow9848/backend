import express from 'express';
import { createShortenForUrl, getAllUrlsOfUser,getUniqueLink } from '../controllers/url.controller.js';
import { protectRoute } from '../middleware/protectRoute.js';

const router = express.Router();

router.post('/', protectRoute, createShortenForUrl)
router.get('/', protectRoute, getAllUrlsOfUser)
router.get('/:id', protectRoute, getUniqueLink)
export default router;