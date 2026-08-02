const express = require("express");
const app = express();
const routerOrders = require('./router/orders');
const routerUsers = require("./router/users");
const PORT=3000;

app.use('/orders',routerOrders);
app.use("/users",routerUsers);

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})