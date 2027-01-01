import express from "express";
import {  createProduct ,getProduct } from "../controllers/product.controller.js";



const Prouter = express.Router();


Prouter.post('/Newproducts', createProduct);
Prouter.get('/products', getProduct);

    
export default Prouter;