require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const adminRoutes=require('./routes/adminRoutes');
const studentRoutes=require('./routes/studentRoutes');


const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongodb connected"))
.catch(err=>console.log("not connected",err));


app.use("/admin", require("./routes/adminRoutes"));
app.use("/student", require("./routes/studentRoutes"));

const PORT=process.env.PORT || 3000
app.listen(PORT,()=>console.log(`server connected to ${PORT}`));


