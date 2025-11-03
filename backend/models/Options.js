const mongoose = require('mongoose');
const { Schema } = mongoose;

const OptionsSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    mcqId:
    {
       type:mongoose.Schema.Types.ObjectId,
       ref:'questions' 
    },
    optiontext: {
        type: String,
        required: true
    },
    isCorrect: 
    {
        type: Boolean,
        default: false // ✅ Boolean 1: correctness
    },
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model('options',OptionsSchema)