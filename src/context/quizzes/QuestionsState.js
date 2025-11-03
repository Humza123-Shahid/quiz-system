import QuestionContext from "./questionContext";
import { useState, useEffect  } from "react";

const QuestionsState=(props)=>{
  const host="http://localhost:5000"
  const questionsInitial=[]
  const optionsInitial=[]

    // const s1={
    //     "name":"Harry",
    //     "class":"5b"
    // }
    // const [state,setState]=useState(s1);
    // const update=()=>{
    //     setTimeout(()=>{
    //         setState({
    //             "name":"Harry",
    //             "class":"10b"
    //         })
    //     },1000);
    // }
    const [questions,setQuestions]=useState(questionsInitial)
    const [options,setOptions]=useState(optionsInitial)
    const [chartData,setChartData]=useState([])

    // const getQuestions=async (id)=>{
    //   const response=await fetch(`${host}/api/questions/fetchallquestions`,{
    //     method:'GET',
    //     headers:{
    //         'Content-Type':'application/json',
    //         'auth-token':localStorage.getItem('token'),
    //         'id':id
    //         }
    //   })
    //   const json=await response.json();
    //   console.log(json);
    //   setQuestions(json)
    // }
    const getQuestions=async ()=>{
      const response=await fetch(`${host}/api/questions/fetchallquestions`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
            }
      })
      const json=await response.json();
      console.log(json);
      setQuestions(json)
    }
     const getQuestionsbyId=async ()=>{
      const response=await fetch(`${host}/api/questions/fetchallquestionsbyId`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
            }
      })
      const json=await response.json();
      console.log(json);
      setQuestions(json)
    }
    //  const getQuestionAnswersbyId=async (id)=>{
    //   const response=await fetch(`${host}/api/questions/getquestion-answersbyquizid/${id}`,{
    //     method:'GET',
    //     headers:{
    //         'Content-Type':'application/json',
    //         'auth-token':localStorage.getItem('token')
    //         }
    //   })
    //   const json=await response.json();
    //   console.log(json);
    //   setQuestionAnswers(json)
    // }
    //   const detailRequests = json.map((q) =>{
        
    //     let mcqId=q._id;
    //     console.log(mcqId);
    //       fetch(`${host}/api/questions/fetchalloptions`,{
    //     method:'POST',
    //     headers:{
    //         'Content-Type':'application/json',
    //         'auth-token':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjg0ZWE2MTkyZTQ1YWQ3YjA5YjkxYzkzIn0sImlhdCI6MTc0OTk4NDc5M30.D2RvoKbAvAQ3q5tQzXWD5eJg9GdTotbSQJY-ucIUpV8'
    //     },
    //     body:JSON.stringify({mcqId})
        
    //   }).then((res) =>{ res.json()})
    // });
    // //console.log(detailRequests);
    //   const allDetails = await Promise.all(detailRequests);
      
    //   setOptions(allDetails);
        // data.forEach(item=>{
        //   fetch(`${host}/api/questions/fetchalloptions`,{
        //   method:'POST',
        //   headers:{
        //       'Content-Type':'application/json',
        //       'auth-token':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjg0ZWE2MTkyZTQ1YWQ3YjA5YjkxYzkzIn0sImlhdCI6MTc0OTk4NDc5M30.D2RvoKbAvAQ3q5tQzXWD5eJg9GdTotbSQJY-ucIUpV8'
        //   },
        //   body:item._id
          
        // }).then(res=>res.json())
        // .then(data=>setOptions([...setOptions,data]))
        // }

        // )
      
      // questions.forEach(question => {
      // const id = question._id;

      //   // Example API call using that ID
      //   fetch(`${host}/api/questions/fetchalloptions`,{
      //       method:'POST',
      //       headers:{
      //           'Content-Type':'application/json',
      //           'auth-token':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjg0ZWE2MTkyZTQ1YWQ3YjA5YjkxYzkzIn0sImlhdCI6MTc0OTk4NDc5M30.D2RvoKbAvAQ3q5tQzXWD5eJg9GdTotbSQJY-ucIUpV8'
      //       },
      //       body:id
            
      //     })
      //     .then(res => res.json())
      //     .then(data => {
      //       setOptions([...setOptions,{data}])
      //     })
      //     .catch(err => console.error(`Error fetching ID ${id}:`, err));
      // });
      //const json=await response.json();
      
      //let qid='68599f07b0e5bdaf41e53bc7';
      // json.forEach(async element => {
      
      //   const response2=await fetch(`${host}/api/questions/fetchalloptions`,{
      //   method:'POST',
      //   headers:{
      //       'Content-Type':'application/json',
      //       'auth-token':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjg0ZWE2MTkyZTQ1YWQ3YjA5YjkxYzkzIn0sImlhdCI6MTc0OTk4NDc5M30.D2RvoKbAvAQ3q5tQzXWD5eJg9GdTotbSQJY-ucIUpV8'
      //   },
      //   body:element._id
        
      // });
      //  const json2=await response2.json();
      //  setOptions([...setOptions,json2])
      // });
      
      
      
    
    const getOptions=async ()=>{
        //console.log(mcqId);
        const response=await fetch(`${host}/api/questions/fetchalloptions`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
        
      });
       const json=await response.json();
      console.log(json)
       //setOptions(prevOptions => [...prevOptions, ...json]);
       setOptions(json);
    }
    const addQuestion=async (qcat,qword,qoptions,answer,tfspecified)=>{
      //console.log(qword,qoption1,qoption2,qoption3,tfvalue); 
      const response=await fetch(`${host}/api/questions/addquestion`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
        body:JSON.stringify({qcat,qword,qoptions,answer,tfspecified})
      });
      const question=await response.json();
      setQuestions(questions.concat(question.savedQuestion));
      return question.success;
    }
    const deleteQuestion= async(id)=>{
      const response=await fetch(`${host}/api/questions/deletequestion/${id}`,{
        method:'DELETE',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
      });
      const json=response.json();
      const newQuestions=questions.filter((question)=>{return question._id!==id})
      setQuestions(newQuestions)
    }
    const editQuestion=async(id,qcat,qword,qoptions,answer,tfspecified)=>{
      console.log(localStorage.getItem('token'));
      const response=await fetch(`${host}/api/questions/updatequestion/${id}`,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
        body:JSON.stringify({qcat,qword,qoptions,answer,tfspecified})
      });
      const json=response.json();
      let newQuestions=JSON.parse(JSON.stringify(questions));
      let newOptions= options.filter(item=>item.mcqId!==id);
      //let newOptions=JSON.parse(JSON.stringify(options));
      for (let index = 0; index < newQuestions.length; index++) {
        const element = newQuestions[index];
        if(element._id===id)
        {
          newQuestions[index].qcat=qcat;
          newQuestions[index].qword=qword;
          newQuestions[index].tfspecified=tfspecified;
          break;
        }
      }

      let a=0
      // if(tfspecified==false)
      // {
      //   for (let index = 0; index < qoptions.length; index++) {
      //     newOptions[(newOptions.length+a)].optiontext=qoptions[index];
          
      //     if(answer==qoptions[index])
      //     {
      //       newOptions[(newOptions.length+a)].isCorrect=true;
      //     }
      //     else
      //     {
      //       newOptions[(newOptions.length+a)].isCorrect=false;
      //     }
      //     a++;
      // }
      // }
      // else{
      //    newOptions[(newOptions.length)].optiontext="true";
          
      //     if(answer=="true")
      //     {
      //       newOptions[(newOptions.length)].isCorrect=true;
      //     }
      //     else
      //     {
      //       newOptions[(newOptions.length)].isCorrect=false;
      //     }
      //     newOptions[(newOptions.length+1)].optiontext="false";
          
      //     if(answer=="false")
      //     {
      //       newOptions[(newOptions.length+1)].isCorrect=true;
      //     }
      //     else
      //     {
      //       newOptions[(newOptions.length+1)].isCorrect=false;
      //     }
          
      // }
      
      // setOptions(newOptions);
      setQuestions(newQuestions);
      return json.success;
    }
    
    useEffect(() => {
        getQuestions();
        getOptions();
    }, []);
    return(
        //<QuestionContext.Provider value={{state,update}}>
        <QuestionContext.Provider value={{questions,options,chartData,setChartData,getOptions,addQuestion,deleteQuestion,editQuestion,getQuestions,getQuestionsbyId}}>
            {props.children}
        </QuestionContext.Provider>
    )
}
export default QuestionsState;