const express = require("express");
const router = express.Router();
const{courses} = require("../data/data");

router.get('/',(req,res)=>{
    const courseName = courses.map(course=>course.name).join(',');
    
    console.log(courseName)
    res.send(`courses: ${courseName}`);
})

router.get('/:id',(req,res)=>{
  const id = Number(req.params.id);
  const course = courses.find(course=>course.id===id);
  if(!course){
    return res.send("Course not found")
  }
  console.log(course);
  res.send(`course : ${course.name}, Description: ${course.description}`)
})


module.exports = router;

