import express from 'express';
import cors from 'cors';
import connectDB from './config/dbconnection.js';

const app=express();
app.use(express.json());
connectDB();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.listen(5000, ()=>{
      console.log('Server is running on port 5000');
});