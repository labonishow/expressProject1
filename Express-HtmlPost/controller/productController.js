const path = require("path");

const getAllProduct = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "products.html"));
};

const postProduct = (req,res)=>{
    const data = req.body;
    console.log(data);
  res.json({value:data.productName});
}


module.exports = {
    getAllProduct,postProduct
};