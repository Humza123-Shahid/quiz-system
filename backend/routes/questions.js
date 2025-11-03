const express=require('express');
const router= express.Router();
var fetchuser=require('../middleware/fetchuser');
const Questions = require('../models/Questions');
const Tfalse = require('../models/Tfalse');
const Options = require('../models/Options');
const { body, validationResult } = require('express-validator');
const { estimatedDocumentCount } = require('../models/User');

// ROUTE 1: Get All the Questions using :GET "/api/questions/fetchallquestions".Login required
router.get('/fetchallquestions',fetchuser,async (req,res)=>{
    try {
    
    const questions=await Questions.find({});
    //const questions=await Questions.find({user:req.user.id});
        res.json(questions)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
router.get('/fetchallquestionsbyId',fetchuser,async (req,res)=>{
    try {
    
    //const questions=await Questions.find({});
    const questions=await Questions.find({user:req.user.id});
        res.json(questions)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
// ROUTE 1: Get All the Questions using :GET "/api/questions/fetchallquestions".Login required
router.get('/fetchalloptions',fetchuser,async (req,res)=>{
    try {
        const options=await Options.find({});
        res.json(options)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})

// router.get('/fetchalloptions',fetchuser,async (req,res)=>{
//     try {
//         const rid=req.header('id')
//         const options=await Options.find({user:rid});
//         res.json(options)
//     } catch (error) {
//         console.error(error.message);
//         res.status(500).send("Internal Server Error");
//     }
// })

// ROUTE 2: Add a new Question using :POST "/api/questions/addquestion".Login required
router.post('/addquestion',fetchuser,[
    body('qword').isLength({ min: 5 })
],async (req,res)=>{
    try {
        const {qcat,qword,qoptions,answer,tfspecified}=req.body;
        let success=false;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({success, errors: errors.array() });
        }
        const question=new Questions({
            qcat,qword,tfspecified,user:req.user.id
        })
        const savedQuestion=await question.save();
        //console.log(tfspecified);
        if(tfspecified=="true")
        {
            if(answer==='true')
            {
                //  await Tfalse.create(
                //     { questionId: savedQuestion._id, tfvalue: true, isCorrect: true ,user:req.user.id}
                // );
                // await Tfalse.create(
                //     { questionId: savedQuestion._id, tfvalue: false, isCorrect: false ,user:req.user.id}
                // );
                await Options.create(
                    { mcqId: savedQuestion._id, optiontext: 'true', isCorrect: true ,user:req.user.id}
                );
                await Options.create(
                    { mcqId: savedQuestion._id, optiontext: 'false', isCorrect: false ,user:req.user.id}
                );
            }
            else
            {
                await Options.create(
                    { mcqId: savedQuestion._id, optiontext: 'false', isCorrect: true ,user:req.user.id}
                );
                await Options.create(
                    { mcqId: savedQuestion._id, optiontext: 'true', isCorrect: false ,user:req.user.id}
                );
                // await Tfalse.create(
                //     { questionId: savedQuestion._id, tfvalue: false, isCorrect: true,user:req.user.id}
                // );
                // await Tfalse.create(
                //     { questionId: savedQuestion._id, tfvalue: true, isCorrect: false,user:req.user.id}
                // );
            }
           
            
                
        }
        else
        {
        qoptions.forEach(async function(qoption) {
               if(answer===qoption)
               {
                await Options.create(
                    { mcqId: savedQuestion._id, optiontext: qoption, isCorrect: true ,user:req.user.id}
                );
               }
               else{
                await Options.create(
                    { mcqId: savedQuestion._id, optiontext: qoption, isCorrect: false ,user:req.user.id}
                );
               }
                
            });
            
        }
        success=true;  
        res.json({success,savedQuestion})
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})
// ROUTE 3: Update an existing Question using :PUT "/api/questions/updatequestion".Login required
router.put('/updatequestion/:id',fetchuser,async (req,res)=>{
    const {qcat,qword,qoptions,answer,tfspecified}=req.body;
    let success=false;
    const newQuestion={};
    const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({success, errors: errors.array() });
        }
    if(qcat){newQuestion.qcat=qcat};
    if(qword){newQuestion.qword=qword};
    // if(qoption1){newQuestion.qoption1=qoption1};
    // if(qoption2){newQuestion.qoption2=qoption2};
    // if(qoption3){newQuestion.qoption3=qoption3};
    // if(tfvalue){newQuestion.tfvalue=tfvalue};
    if(tfspecified){newQuestion.tfspecified=tfspecified};
   
    
    const qopt=await Options.find({mcqId:req.params.id});

    let question=await Questions.findById(req.params.id);
    if(!question){return res.status(404).send("Not Found")}

    if(question.user.toString()!==req.user.id){
        return res.status(401).send("Not Allowed")
    }
    question =await Questions.findByIdAndUpdate(req.params.id,{$set:newQuestion},{new:true})
    if(tfspecified=="false")
    {
        
        qoptions.forEach(async function(item, index) {
             //a=qopt.optiontext;
            
            const found = qopt.some(el => el._id == item.optId);
            if (!found)
            {
                if(item.optText==answer)
                {
                    let addopt=await Options.create(
                        { mcqId: req.params.id, optiontext: item.optText, isCorrect: true,user:req.user.id}
                    );
                }
                else{
                    let addopt=await Options.create(
                        { mcqId: req.params.id, optiontext: item.optText, isCorrect: false,user:req.user.id}
                    );
                }
                
            }
            //console.log(`Index: ${index}, ID: ${item.id}, Name: ${item.name}, Age: ${item.age}`);
        });
        qopt.forEach(async function(item, index) {
            //res.json(item.optiontext)
            // res.json(item._id)
            // a++
            const found = qoptions.some(el => el.optId == item._id);
            if (!found)
            {
                let delopt=await Options.findByIdAndDelete(item._id);
            }
            else
            {
                const newOption={};

                
                const filteredopt=qoptions.find(da=>da.optId==item._id)
                //res.json(filteredopt.optText)
                if(filteredopt.optText){newOption.optiontext=filteredopt.optText};
                if(filteredopt.optText==answer){
                    newOption.isCorrect=true
                }
                else{
                    newOption.isCorrect=false
                }
                let uptopt=await Options.findByIdAndUpdate(item._id,{$set:newOption},{new:true})
            }
            
            //console.log(`Index: ${index}, ID: ${item.id}, Name: ${item.name}, Age: ${item.age}`);
        });
    }
    //let options=await Options.deleteMany({mcqId:req.params.id})
    // if(tfspecified=="false")
    // {
    //      const newOptions=qoptions
    // .filter(user => user==answer) // Only active users
    // .map(user => ({
    //     optiontext: user,
    //     isCorrect:true
        
    // }));
    // const newOptions2=qoptions
    // .filter(user => user!==answer) // Only active users
    // .map(user => ({
    //     optiontext: user,
    //     isCorrect:false
        
    // }));
    // const combined = [...newOptions, ...newOptions2];
    // combined.forEach(async function(optcombined) {
    // await Options.create(
    //                 { mcqId: req.params.id, optiontext: optcombined.optiontext, isCorrect: optcombined.isCorrect,user:req.user.id}
    //             );
    // })
    // }
    else
    {
        qopt.forEach(async function(item, index) {
            const newOption={};
            if(item.optiontext){newOption.optiontext=item.optiontext};
                if(item.optiontext==answer){
                    newOption.isCorrect=true
                }
                else{
                    newOption.isCorrect=false
                }
            let uptopt=await Options.findByIdAndUpdate(item._id,{$set:newOption},{new:true})
            
            //console.log(`Index: ${index}, ID: ${item.id}, Name: ${item.name}, Age: ${item.age}`);
        });
        // if(answer==='true')
        //     {
        //         let uptopt=await Options.findByIdAndUpdate(qopt_id,{$set:newOption},{new:true})
        //         //  await Tfalse.create(
        //         //     { questionId: savedQuestion._id, tfvalue: true, isCorrect: true ,user:req.user.id}
        //         // );
        //         // await Tfalse.create(
        //         //     { questionId: savedQuestion._id, tfvalue: false, isCorrect: false ,user:req.user.id}
        //         // );
        //         await Options.create(
        //             { mcqId:  req.params.id, optiontext: 'true', isCorrect: true ,user:req.user.id}
        //         );
        //         await Options.create(
        //             { mcqId:  req.params.id, optiontext: 'false', isCorrect: false ,user:req.user.id}
        //         );
        //     }
        //     else
        //     {
        //         await Options.create(
        //             { mcqId:  req.params.id, optiontext: 'false', isCorrect: true ,user:req.user.id}
        //         );
        //         await Options.create(
        //             { mcqId:  req.params.id, optiontext: 'true', isCorrect: false ,user:req.user.id}
        //         );
        //     }
           
    }
   
    
    success=true;
    res.json({success,question});
})
// ROUTE 4: Delete an existing Question using :DELETE "/api/questions/deletequestion".Login required
router.delete('/deletequestion/:id',fetchuser,async (req,res)=>{

    let question=await Questions.findById(req.params.id);
    if(!question){return res.status(404).send("Not Found")}

    if(question.user.toString()!==req.user.id){
        return res.status(401).send("Not Allowed")
    }

    question =await Questions.findByIdAndDelete(req.params.id)
    res.json({"Success":"Question has been deleted.",question:question});
})
module.exports = router