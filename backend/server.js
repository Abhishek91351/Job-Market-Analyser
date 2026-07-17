const express = require("express");
const cors = require("cors");
const multer = require("multer");
const XLSX = require("xlsx");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 8000;

// This variable stores Excel data
let excelData = [];

// Store uploaded file in memory
const storage = multer.memoryStorage();

const upload = multer({
  storage,
});

// Home Route
app.get("/", (req, res) => {
  res.send("Backend Running...");
});

// Upload Excel
app.post("/upload", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an Excel file",
      });
    }

    // Read workbook
    const workbook = XLSX.read(req.file.buffer, {
      type: "buffer",
    });

    // First sheet
    const sheetName = workbook.SheetNames[0];

    const worksheet = workbook.Sheets[sheetName];

    // Convert sheet to JSON
    excelData = XLSX.utils.sheet_to_json(worksheet);

    console.log("========== Uploaded Excel ==========");
    console.log(excelData);

    res.status(200).json({
      success: true,
      message: "Excel Uploaded Successfully",
      totalJobs: excelData.length,
      data: excelData,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});

// Fetch uploaded jobs
app.get("/jobs", (req, res) => {
  res.status(200).json(excelData);
});

// Delete uploaded data
app.delete("/jobs", (req, res) => {
  excelData = [];

  res.json({
    success: true,
    message: "All jobs deleted",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
























































// const express=require("express")
// const app=express()
// const PORT=8000
// app.use(express.json())
// const users=[]
// // -------create students----------
// app.post('/addUser',(req,res)=>{
//     const {name,rollNo,marks}=req.body
//     const user={
//         name,
//         rollNo,
//         marks
//     }
//     const userExist=users.find((item)=>item.rollNo===rollNo)
//     if(userExist){
//         return res.status(400).json({message:"user already exist"})
//     }
//     users.push(user)
//     return res.status(201).json({
//         message:{ success: true,message:"student added sucessfully"}
//     })
// })
// // ------------------get student with name-------------
// app.get('/user/:userName',(req,res)=>{
//     const {userName}=req.params;
//     const userFind=users.find((item)=>item.name.toLowerCase().includes(userName.toLowerCase()))
//     if(!userFind){
//         return res.status(404).json({message:"user not found with the name"})
//     }
//     return res.status(200).json({
//         message:{
//             success:true,
//             message:"user data fetched successfully"
//         }
//     })
// })
// // ------------------update student marks with roll no------
// app.put("/user/:rollNo",(req,res)=>{
//     const rollNo=Number(req.params.rollNo)
//     const {marks}=req.body
//     const user=users.find((item)=>item.rollNo==rollNo)
//     if(!user){
//         return res.status(404).json({message:"student not found"})
//     }
//     user.marks=marks
//     return res.status(200).json({message:"user data updated sucessfully"})
// })

// app.listen(PORT,()=>{
//     console.log("server is listening on PORT: ", PORT)
// })











