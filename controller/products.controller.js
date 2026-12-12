const Product = require("../practiceModels/model1");

const getProducts = (req, res) => {
    try{
        const products = Product.find({});
    res.status(200).json(products);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
  
}

const getProductById = async (req, res) => {
     try {
    const { id } = req.params;
    const productID = await Product.findById(id);
    res.status(200).json(productID);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

const addProduct = async (req, res) => {
    try {
        const addProduct = await Product.create(req.body);
        res.status(200).json(addProduct);
      } catch (error) {
        res.status(404).json({ message: error.message });
      }
}

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await Product.findByIdAndUpdate(id, req.body);
        res.status(200).json({ message: "Product updated successfully" });
    
        if (!product) {
          return res.status(404).json({
            message: "No such product found",
          });
    
          const updatedProduct = await Product.findByIdAndUpdate(id, req.body, {});
          res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct,
          });
        }
      } catch (error) {
        res.status(500).json({ message: error.message });
      }};

      const deleteProduct = async (req, res) => {
        try {
            const { id } = req.params;
            const product = await Product.findByIdAndDelete(id);
            if (!product) {
              return res.status(404).json({
                message: "No such product found",
              });
            }
            res.status(200).json({ message: "Product deleted successfully" });
          } catch (error) {
            res.status(500).json({ message: error.message });
          }
      }

module.exports = { getProducts, getProductById, addProduct, updateProduct, deleteProduct };