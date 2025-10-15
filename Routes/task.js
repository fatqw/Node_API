import express from "express";

import{ CreateTask ,GetMyAllTask,UpdateTask,DeleteTask}from "../Controllers/task.js"
import { IsAuthenticated } from "../Middlewares/Auth.js";

const t_router=express.Router();

t_router.post("/new",IsAuthenticated,CreateTask);
t_router.get("/all",IsAuthenticated,GetMyAllTask);
// t_router.route("/:id").put(IsAuthenticated,UpdateTask).delete(IsAuthenticated,DeleteTask);
t_router.put("/Update/:id",IsAuthenticated,UpdateTask)
t_router.delete("/Delete/:id",IsAuthenticated,DeleteTask)


export default t_router;