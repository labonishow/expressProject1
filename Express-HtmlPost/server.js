const express = require("express");
const app = express();
const productRoutes = require("./routes/productRoutes")
const PORT = 3000;

app.use(express.json())
app.use(express.static("public"));
app.use('/api/products',productRoutes);

app.use((req,res)=>{
    res.status(404).send("Page Not Found");
})
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})