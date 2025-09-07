import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { connectDB } from './utils/connectDB.js';
import userRoutes from './routes/user.route.js'
import urlRoutes from './routes/url.route.js'
import redirectRouter from './routes/redirect.route.js'
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
  origin: 'https://bitly-seven.vercel.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH'],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json())
app.use('/api/auth',userRoutes);
app.use('/api/bitly/v1.0/url',urlRoutes)
app.use('/',redirectRouter)
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    })
})
