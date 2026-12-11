import express from "express";
const app=express();
const port=3000;
app.get("/api/employees",(req,res)=>{
    res.send("Employee management system");
});
app.post("/api/auth/login",(req,res)=>{

});
app.post("/api/auth/register",(req,res)=>{

});
app.post("/api/employees",(req,res)=>{

});
app.put("/api/employees/:id",(req,res)=>{

});
app.delete("/api/employees/:id",(req,res)=>{

});
app.get("/api/departments",(req,res)=>{

});
app.post("/api/attendance/checkin",(req,res)=>{

});
app.post("/api/attendance/checkout",(req,res)=>{

});
app.post("/api/leaves",(req,res)=>{

});
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});