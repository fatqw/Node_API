import ErrorHandler from "../Middlewares/error.js";
import {Task} from "../Models/task.js"

export const CreateTask = async (req, res) => {
    try {
        const {title, description} = req.body;
        
        const task = await Task.create({ title, description, user:req.user });
        
        res.status(201).json({
            success: true,
            message: "Task Successfully Created",
            task,
        });
        
    } catch (error) {
      next(error)
    }
};


export const GetMyAllTask = async (req, res) => {
    try {
        const userid = req.user._id;
        const tasks = await Task.find({ user: userid });
        res.status(201).json({
            success: true,
            message: "My all tasks",
            tasks,
        });

    } catch (err) {
     next(err)
    }
};
export const UpdateTask = async (req, res,next) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);
        
        // Check if task exists
        if (!task)   return next(new ErrorHandler("Invalid ID ❌",404));
        
    
        task.isCompleted = !task.isCompleted;
        await task.save();
    
        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });
        
    } catch (err) {
       
       return next(error);
        
    }
};
export const DeleteTask = async (req, res,next) => {
    try { 
        const { id } = req.params;
        const task = await Task.findById(id);
        if (!task)   return next(new ErrorHandler("Invalid ID ❌ ",404));
        await Task.findByIdAndDelete(id);
    
        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });   
    } catch (err){ return next( new ErrorHandler("Nice🎀🎀",400));}
};