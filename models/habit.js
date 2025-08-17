const mongoose=require("mongoose");

const habits=new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  completed: { type: Boolean, default: false },
  date: { type: Date, default: Date.now },
  user:{type:mongoose.Schema.Types.ObjectId,ref:"user",required: true }
});

module.exports=mongoose.model("Habit",habits)