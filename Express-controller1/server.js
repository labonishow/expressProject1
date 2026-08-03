const express = require("express");
const app = express();
const userRouter = require("./routes/userRoutes")
const productRouter = require("./routes/productRoutes")
const cartRouter = require("./routes/cartRoutes")
const PORT = 3000;

app.use(express.json());
app.use('/users',userRouter);
app.use('/products',productRouter);
app.use('/cart',cartRouter);
app.use((req,res)=>{
    res.status(404).send("Page Not Found");
})
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})