const express = require("express");
const app = express();
const userRouter = require("./routes/userRoutes")
const productRouter = require("./routes/productRoutes")
const cartRouter = require("./routes/cartRoutes")
const PORT = 3000;

app.use(express.json());
app.use('/api/users',userRouter);
app.use('/api/products',productRouter);
app.use('/api/cart',cartRouter);

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})