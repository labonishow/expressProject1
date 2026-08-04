const express = require("express");
const app = express();
const productRouter = require("./routes/productRoutes")

const PORT = 3000;

app.use(express.json());

app.use('/products',productRouter);

app.use((req,res)=>{
    res.status(404).send("Page Not Found");
})
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})