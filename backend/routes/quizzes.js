const express=require('express');
const router= express.Router();
var fetchuser=require('../middleware/fetchuser');
const Quiz = require('../models/Quizzes');
const { body, validationResult } = require('express-validator');
const QuestionAnswers = require('../models/Question-Answers');

// ROUTE 1: Get All the Notes using :GET "/api/quizzes/fetchallquizzes".Login required
router.get('/fetchallquizzes',fetchuser,async (req,res)=>{
    try {
        const quizzes=await Quiz.find({});
        //const quizzes=await Quiz.find({user:req.user.id});
        res.json(quizzes)
    } 
    catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/fetchallquizzesbyId',fetchuser,async (req,res)=>{
    try {
       // const quizzes=await Quiz.find({});
        const quizzes=await Quiz.find({user:req.user.id});
        res.json(quizzes)
    } 
    catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/checkcategorybyId',fetchuser,async (req,res)=>{
    try {
       // const quizzes=await Quiz.find({});
        let success = false;
        const type= req.header('type');
        const qclass= req.header('qclass');

        console.log(type)
        const quizzes=await Quiz.find({user:req.user.id,type:type,user_class:qclass});
        console.log(quizzes)
        if(quizzes.length==0)
        {
            success=true;
            res.json({success,quizzes});
        }
        else{

            res.json({success,quizzes});

        }
        res.json({success,quizzes});
    } 
    catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/fetchallquizzesbyClass',fetchuser,async (req,res)=>{
    try {
        const qclass= req.header('class');
        const quizzes=await Quiz.find({user_class:qclass});
        const answer=await QuestionAnswers.find({user:req.user.id})
        // for (const element of quizzes) {
        //     answer=await QuestionAnswers.find({quiz_id:element._id});
        //     //console.log(answer)
        //     // for(const ele of answer)
        //     // {
        //     //     //console.log(ele)
        //     //      quizzes.filter(quiz=>quiz._id!==ele.quiz_id)
        //     //      //console.log(quizzes)
        //     // }
           
        // }
        const availableQuizzes = quizzes.filter(
            quiz => !answer.some(cq => cq.quiz_id == quiz.id)
        );
        //quizzes.filter(quiz=>quiz._id!==answer[0].quiz_id)
        //const quizzes2=quizzes.filter(quiz=>quiz._id!=QuestionAnswers.quiz_id)
        res.json(availableQuizzes)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/fetchallquizzesbyCat',fetchuser,async (req,res)=>{
    try {
        const qcat= req.header('qcat');
        const quizzes=await Quiz.find({type:qcat});
        res.json(quizzes)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})



// ROUTE 2: Add a new Note using :POST "/api/quizzes/addquiz".Login required
router.post('/addquiz',fetchuser,[
    body('totalquestion').isLength({ min: 1 }),
    body('type').isLength({ min: 3 })
],async (req,res)=>{
    try {
        let success = false;
        const {user_class,totalquestion,type,totaldays}=req.body;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({ success,errors: errors.array() });
        }
        const quiz=new Quiz({
            user_class,totalquestion,type,totaldays,user:req.user.id
        })
        const savedQuiz=await quiz.save();
        success=true;
        res.json(success,savedQuiz)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
// ROUTE 3: Update an existing Note using :PUT "/api/quizzes/updatequiz".Login required
router.put('/updatequiz/:id',fetchuser,async (req,res)=>{
    const {user_class,totalquestion,type,expiry}=req.body;
    const newQuiz={};
    if(user_class){newQuiz.user_class=user_class};
    if(totalquestion){newQuiz.totalquestion=totalquestion};
    if(type){newQuiz.type=type};
    if(expiry){newQuiz.totaldays=expiry};
    const existing = await Quiz.findOne({ type: type,user_class:user_class, _id: { $ne: req.params.id } });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Category name already exists.' });
    }
    let quiz=await Quiz.findById(req.params.id);
    if(!quiz){return res.status(404).send("Not Found")}

    if(quiz.user.toString()!==req.user.id){
        return res.status(401).send("Not Allowed")
    }

    quiz =await Quiz.findByIdAndUpdate(req.params.id,{$set:newQuiz},{new:true})
    res.json({success: true, data:quiz});
})
// ROUTE 4: Delete an existing Note using :DELETE "/api/quizzes/deletequiz".Login required
router.delete('/deletequiz/:id',fetchuser,async (req,res)=>{

    let quiz=await Quiz.findById(req.params.id);
    if(!quiz){return res.status(404).send("Not Found")}

    if(quiz.user.toString()!==req.user.id){
        return res.status(401).send("Not Allowed")
    }

    quiz =await Quiz.findByIdAndDelete(req.params.id)
    res.json({"Success":"Note has been deleted.",quiz:quiz});
})
module.exports = router