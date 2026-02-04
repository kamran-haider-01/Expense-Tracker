import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./database/db.js";
import userRoute from "./routes/user.routes.js";
import expenseRoute from "./routes/expense.routes.js";

dotenv.config({});


const app=express();
const PORT=8000;

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const corsoption= {
    origin:"http://localhost:5173",
    credentials:true
}
app.use(cors(corsoption));

// api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/expense", expenseRoute);

app.listen(PORT, ()=>{
    connectDB();
    console.log(`Server connected to PORT ${PORT} successfully`);
    
})