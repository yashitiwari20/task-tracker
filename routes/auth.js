const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const User=require("../models/user");
const router=express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    // Generate token
    const token = jwt.sign({ id: newUser._id }, "secretkey", { expiresIn: "1h" });

    res.status(201).json({
      token,
      user: { id: newUser._id, username: newUser.username, email: newUser.email },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const existinguser=await User.findOne({email});
        if(!existinguser)
        {
            return res.status(400).json({message:"user not found"});
        }

        const isMatch=await bcrypt.compare(password,existinguser.password);
       if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

       const token=jwt.sign({id:existinguser._id},"secretkey",{expiresIn:"1h"})
    res.json({ token });
    }catch(e){
        res.status(500).json({message:e.message});
    }
})

module.exports=router;