const express=require('express');
const router= express.Router();
var fetchuser=require('../middleware/fetchuser');
const Result = require('../models/Results');
const QuestionAnswers = require('../models/Question-Answers');
const mongoose = require('mongoose');

const { body, validationResult } = require('express-validator');

// ROUTE 1: Get the Results using :GET "/api/results/fetchquizzesbyresults".Login required
router.get('/fetchquizzesbyresults',fetchuser,async (req,res)=>{
    try {
        const uniqueQuizCount=await QuestionAnswers.distinct("quiz_id").then(quizs => quizs.length);
        res.json({uniqueQuizCount})
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
// ROUTE 2: Add a new Result using :POST "/api/results/submitresults".Login required
router.post('/submitresults',fetchuser,[
    body('score').isLength({ min: 3 })
],async (req,res)=>{
    try {
        const {score}=req.body;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
        }
        const result=new Result({
            score,user:req.user.id
        })
        const savedResult=await result.save();
        res.json(savedResult)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
// ROUTE 2: Add a new question-answers using :POST "/api/results/submitquestion-answers".Login required
router.post('/submitquestion-answers',fetchuser,async (req,res)=>{
    try {
        const {quiz_id,question_id,answer_id,isCorrect}=req.body;
        const qanswer=new QuestionAnswers({
            quiz_id,question_id,answer_id,isCorrect,user:req.user.id
        })
        const savedAnswers=await qanswer.save();
        res.json(savedAnswers)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/getquestion-answers/:id',fetchuser,async (req,res)=>{
    try {
        //const qnas=await QuestionAnswers.find({question_id:req.params.id});
        //res.json(qnas);
         const exists = await QuestionAnswers.exists({ question_id:req.params.id });

        if (exists) {
        res.status(200).json({ message: 'User exists', exists: true });
        } else {
        res.status(404).json({ message: 'User not found', exists: false });
        }
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/getquestion-answersbyquizid/:quizId',fetchuser,async (req,res)=>{
    try {
        const { quizId } = req.params;
        const quizObjectId = new mongoose.Types.ObjectId(quizId);
        const results = await QuestionAnswers.aggregate([
        { $match: { quiz_id:quizObjectId  } },
        {
        $group: {
            _id: "$user",
            correctCount: {
            $sum: { $cond: ["$isCorrect", 1, 0] }
            },
            incorrectCount: {
            $sum: { $cond: ["$isCorrect", 0, 1] }
            }
        }
        },
        {
        $project: {
            userId: "$_id",
            correctCount: 1,
            incorrectCount: 1,
            _id: 0
        }
        }
        ]);
        //const qnas=await QuestionAnswers.find({question_id:req.params.id});
        res.json(results);
        
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
// router.get('/getquestion-answersbyquizid/:quizId',fetchuser,async (req,res)=>{
//     try {
//        const qnas=await QuestionAnswers.find({});
//        res.json(qnas);
        
//     } catch (error) {
//         console.error(error.message);
//         res.status(500).send("Internal Server Error");
//     }
// })

module.exports =router