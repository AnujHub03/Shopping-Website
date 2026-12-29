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