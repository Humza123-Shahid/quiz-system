const mongoose = require('mongoose');
const { Schema } = mongoose;

const QuestionAnswersSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    quiz_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'quizzes'
    },
    question_id:
    {
       type:mongoose.Schema.Types.ObjectId,
       ref:'questions' 
    },
    answer_id:
    {
       type:mongoose.Schema.Types.ObjectId,
       ref:'options',
       default: null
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

module.exports=mongoose.model('question-answers',QuestionAnswersSchema)