import express from "express";
import {  createProduct } from "../controllers/product.controller.js";



const Prouter = express.Router();


Prouter.post('/Newproducts', createProduct);


    
export default Prouter;