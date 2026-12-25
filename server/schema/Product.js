import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Product name is required'], 
    trim: true 
  },
  brand: { 
    type: String, 
    required: [true, 'Brand name is required'], 
    trim: true 
  },
  category: { 
    type: String, 
    required: [true, 'Category is required'], 
    enum: ['Topwear', 'Hoodies', 'Bottomwear', 'Outerwear', 'Footwear','Sportswear', 'Accessories'], 
    default: 'Topwear' 
  },
  price: { 
    type: Number, 
    required: [true, 'Price is required'], 
    min: 0 
  },
  stock: { 
    type: Number, 
    required: [true, 'Stock count is required'], 
    min: 0, 
    default: 0 
  },
  sizes: { 
    type: [String], 
    required: true, 
    default: ['S', 'M', 'L', 'XL'] 
  },
  images: { 
    type: String, 
    required: true,
  },
  isFeatured: { 
    type: Boolean, 
    default: false 
  },
  description: { 
    type: String, 
    required: [true, 'Description is required'], 
    trim: true 
  },
  status: { 
    type: String, 
    enum: ['In Stock', 'Low Stock', 'Out of Stock'], 
    default: 'In Stock' 
  }
}, { 
  timestamps: true 
});

// Automatically calculate stock status before saving

productSchema.pre('save', function() {
  if (this.stock === 0) {
    this.status = 'Out of Stock';
  } else if (this.stock < 10) {
    this.status = 'Low Stock';
  } else {
    this.status = 'In Stock';
  }
});

const NewProduct = mongoose.model('Product', productSchema);
export default  NewProduct ;
