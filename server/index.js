import express from 'express';
import cors from 'cors';

const app=express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.listen(5000, ()=>{
      console.log('Server is running on port 5000');
});