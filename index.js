const express=require('express');
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const cors=require('cors');

const app=express();
app.use(cors());
app.use(express.json());
dotenv.config();

const habitRoutes=require("./routes/habitRoutes");
app.use("/api/habits",habitRoutes);

const authRoutes=require("./routes/auth")
app.use('/api/auth',authRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("mongodb connected")
})
.catch((Error)=>console.log(Error));

app.get('/',(req,res)=>{
    res.send(" backend is runing")
});

const Port=process.env.Port||5000;
app.listen(Port,()=>{
    console.log("server is runing")
});