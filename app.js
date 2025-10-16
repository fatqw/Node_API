
import express from "express";
import userRouter from "./Routes/user.js"; 
import TaskRouter from "./Routes/task.js"
import ConnectDB from "./Data/Database.js";
import cookieParser from "cookie-parser";
import { errorHandle } from "./Middlewares/error.js";
import cors from "cors";

ConnectDB();
const app = express();

app.use(errorHandle);
 
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin:[process.env.Frontend_URI],
  method:["GET","PUT","POST","DELETE"],
  credentials:true,
}))
app.use("/users", userRouter);
app.use("/tasks",TaskRouter);

app.get("/", (req, res) => {
  res.json({
    Name:"Fatima✨",
    Friend_name:"Fiza🎊",
    Descrition:"Weare Best Friends Forever Inshallah💞"
  }
});



app.listen(5000, () => {
  console.log("App is working at http://localhost:5000");
});
