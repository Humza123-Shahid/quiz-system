import QuizContext from "./quizContext";
import { use, useState,useEffect} from "react";

const QuizState=(props)=>{
  const host="http://localhost:5000"
  const quizzesInitial=[]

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
    const [quizzes,setQuizzes]=useState(quizzesInitial)
    const [quizzes2,setQuizzes2]=useState(quizzesInitial)

    const getQuizzes=async ()=>{
      const response=await fetch(`${host}/api/quizzes/fetchallquizzes`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        }
      });
      const json=await response.json()
      setQuizzes(json)
      return json;
    }
    const getQuizzesbyClass=async (qclass)=>{
      const response=await fetch(`${host}/api/quizzes/fetchallquizzesbyClass`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token'),
            'class':qclass
        }
      });
      const json=await response.json()
      setQuizzes(json)
      return json;
    }
    const getQuizzesbyId=async ()=>{
      const response=await fetch(`${host}/api/quizzes/fetchallquizzesbyId`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        }
      });
      const json=await response.json()
      setQuizzes2(json)
    }
    // const checkCategory=async (type)=>{
    //   const response=await fetch(`${host}/api/quizzes/checkcategorybyId`,{
    //     method:'GET',
    //     headers:{
    //         'Content-Type':'application/json',
    //         'auth-token':localStorage.getItem('token'),
    //         'type':type

    //     }
    //   });
    //   const json=await response.json()
    //   // if(json.success)
    //   // {
    //   //   return true;
    //   // }
    //   // return false;
    //   console.log(json);
    //   if(json.success)
    //   {
    //     return true;
    //   }
    //   else
    //   {
    //     return false;
    //   }
    // }
    const getQuizzesbyCat=async (qcat)=>{
      const response=await fetch(`${host}/api/quizzes/fetchallquizzesbyCat`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjg0ZWE2MTkyZTQ1YWQ3YjA5YjkxYzkzIn0sImlhdCI6MTc0OTk4NDc5M30.D2RvoKbAvAQ3q5tQzXWD5eJg9GdTotbSQJY-ucIUpV8',
            'qcat':qcat
        }
      });
      const json=await response.json()
      setQuizzes(json)
      
    }
    const addQuiz=async (user_class,totalquestion,type,totaldays)=>{
      console.log(totalquestion,type); 
      const response=await fetch(`${host}/api/quizzes/addquiz`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
        body:JSON.stringify({user_class,totalquestion,type,totaldays})
      });
      const quiz=await response.json();
      setQuizzes(quizzes.concat(quiz));
      return quiz.success;
    }
    const deleteQuiz= async(id)=>{
      const response=await fetch(`${host}/api/quizzes/deletequiz/${id}`,{
        method:'DELETE',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
      });
      const json=response.json();
      const newQuizzes=quizzes2.filter((quiz)=>{return quiz._id!==id})
      setQuizzes2(newQuizzes)
    }
    const editQuiz=async(id,user_class,totalquestion,type,expiry)=>{
      const response=await fetch(`${host}/api/quizzes/updatequiz/${id}`,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
        body:JSON.stringify({user_class,totalquestion,type,expiry})
      });
      const json=await response.json();
      if(json.success)
      {
        let newQuizzes=JSON.parse(JSON.stringify(quizzes));
      for (let index = 0; index < newQuizzes.length; index++) {
        const element = newQuizzes[index];
        if(element._id===id)
        {
           newQuizzes[index].user_class=user_class;
          newQuizzes[index].totalquestion=totalquestion;
          newQuizzes[index].type=type;
           newQuizzes[index].totaldays=expiry;
          break;
        }
      }
      setQuizzes(newQuizzes);
      }
      return json;
      
    }
    useEffect(() => {
        getQuizzes();
    }, []);
    return(
        //<QuizContext.Provider value={{state,update}}>
        <QuizContext.Provider value={{quizzes,quizzes2,addQuiz,deleteQuiz,editQuiz,getQuizzes,getQuizzesbyClass,getQuizzesbyId,getQuizzesbyCat}}>
            {props.children}
        </QuizContext.Provider>
    )
}
export default QuizState;