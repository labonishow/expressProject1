const express = require("express");
const app = express();
const PORT = 4000;

app.get('/welcome/:username',(req,res)=>{
    const username = req.params.username;
   // const name = req.query.name;
    const role = req.query.role;

    res.send(`Welcome ${username}, your role is ${role}`)

})

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})