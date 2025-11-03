const mongoose = require('mongoose');
const { Schema } = mongoose;

const TfalseSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    questionId:
    {
       type:mongoose.Schema.Types.ObjectId,
       ref:'questions' 
    },
    tfvalue:{
        type:Boolean,
        required:true
    },
    isCorrect: {
    type: Boolean,
    default: false // ✅ Boolean 1: correctness
    } ,
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model('tfs',TfalseSchema)