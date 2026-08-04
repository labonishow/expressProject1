const productServices = require("../services/productServices")
const getAllProducts = (req,res)=>{
    const result = productServices.getAllProducts();
     res.send(result);
}

const addProduct = (req,res)=>{
    const result = productServices.addProduct();
    res.send(result);
}

const getProductById = (req,res)=>{
    const {id} = req.params;
    const result = productServices.getProductById(id);
    res.send(result);
}


module.exports={getAllProducts,addProduct, getProductById};