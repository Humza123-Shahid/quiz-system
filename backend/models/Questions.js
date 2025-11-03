const mongoose = require('mongoose');
const { Schema } = mongoose;

const QuestionsSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    qcat:{
         type:String,
         required:true
    },
    qword:{
        type:String,
        required:true
    },
    tfspecified:{
        type:Boolean,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model('questions',QuestionsSchema)