
const getAllUsers = (req,res)=>{
    res.send("Fetching all users");
}

const addUser = (req,res)=>{
    res.send("Adds a new user");
}

const getUserById = (req,res)=>{
    const {id} = req.params;
    res.send(`Fetches a specific user by ID: ${id} `);
}

module.exports = { getAllUsers, addUser, getUserById}