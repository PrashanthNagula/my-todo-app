const express = require("express");
const todo = require("../models/todo")


const router = express.Router();

//get all todos
router.get("/", async(req,res) => {
    try{
        const todos = await todo.find();
        res.json(todos);
    }catch(err){
        res.status(500).json({message: err.message});
    }
});

//create a new todo
router.post("/", async(req,res) => {
    const dataToSave = new todo({
        text: req.body.text
    });

    try{
        const savedData = await dataToSave.save();
        res.status(201).json(savedData);
    }catch (err){
        res.status(500).json({message: err.message});
    }
})

//update a todo
router.put("/:id", async (req,res) => {
    try{
        const updatedData = await todo.findByIdAndUpdate(req.params.id, req.body,{new:true});
        res.status(201).json(updatedData)
    }catch (err){
        res.status(500).json({message: err.message});
    }
})

//delete a todo
router.delete("/:id", async(req,res) => {
    try{
    const deletedTodo = await todo.findByIdAndDelete(req.params.id);
    res.status(201).json(deletedTodo);
    }catch(err){
        res.status(500).json({message: err.message});
    }
})

module.exports = router;