const express = require("express");
const router = express.Router();
const {students} = require("../data/data");

router.get('/',(req,res)=>{
    const studentDetails = students.map(student=>student.name).join(',');
    
    console.log(studentDetails)
    res.send(`Students: ${studentDetails}`);
})

router.get('/:id',(req,res)=>{
  const id = Number(req.params.id);
  const student = students.find(student=>student.id===id);
  if(!student){
    return res.send("Student not found")
  }
  console.log(student);
  res.send(`student : ${student.name}`)
})


module.exports = router;

