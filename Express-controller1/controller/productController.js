
const getAllProducts = (req,res)=>{
     res.send("Fetchs all products");
}

const addProduct = (req,res)=>{
    res.send("Adds a new product");
}

const getProductById = (req,res)=>{
    const {id} = req.params;
    res.send(`Fetching product with ID: ${id}`);
}


module.exports={getAllProducts,addProduct, getProductById};