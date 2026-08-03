
const getProduct = (req,res)=>{
     res.send("Fetching all products");
}

const createProduct = (req,res)=>{
    res.send("Adding a new product");
}

const getProductId = (req,res)=>{
    const {id} = req.params;
    res.send(`Fetching product with ID: ${id}`);
}


module.exports={getProduct, createProduct,getProductId};