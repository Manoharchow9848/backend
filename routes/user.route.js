import express from 'express'
import { signup,login,googleLogin,checkAuth } from '../controllers/user.controller.js';
import {protectRoute} from '../middleware/protectRoute.js'

const router = express.Router();

router.post('/signup',signup);
router.post('/login',login)
router.post('/google',googleLogin);
router.get('/check',protectRoute,checkAuth)



export default router;