const mongoose = require('mongoose');
const { Schema } = mongoose;

const QuizzesSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    user_class:
    {
        type:String,
    },
    totalquestion:{
        type: Number,
        required:true
    },
    type:{
        type: String,
        required:true
    },
    totaldays:{
        type: Number,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model('quizzes',QuizzesSchema)