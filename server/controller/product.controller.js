import NewProduct from "../schema/Product.js";


export const getProduct = async (req, res) => {
  try {
    const products = await NewProduct.find({});
    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const createProduct = async (req, res) => {
  try {
    const { name, brand, category, price, stock, sizes, images, isFeatured, description } = req.body;

    // Validation check
    // if (!name || !brand || !price || !stock || !images) {
    //   return res.status(400).json({ success: false, message: 'Please provide all required fields including images.' });
    // }

    const product = await NewProduct.create({
      name,
      brand,
      category,
      price,
      stock,
      sizes,
      images,
      isFeatured,
      description
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

