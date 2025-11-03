import React,{ useState, useRef, useContext, useEffect} from 'react'
import questionContext from '../context/quizzes/questionContext'

import { useNavigate,useLocation} from 'react-router-dom';

const itemsPerPage = 1;
const  questionDuration= 10;
const Questions = () => {
  const location = useLocation();
  //const mySubmitRef = useRef(null);
  //const {totalQuestion,quiz_id}= location.state||{};
   //const qcategory= location.state?.qcat;
  const context=useContext(questionContext);
  const {questions,options,getQuestions,getOptionsByQuestionId,getOptions}=context;
   const catId=location.state?.quizid;
    const category=location.state?.quiztype;
 // const [page, setPage] = useState(1);
  const [qword, setQword] = useState("");
  const [option1, setOption1] = useState("");
  const [qnum, setQnum] = useState(1);
  //const [count, setCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(questionDuration); // e.g., 60 seconds total
  //const [isActive, setIsActive] = useState(true);
   const [results, setResults] = useState([]);
   const [totalanswers, setTotalanswers] = useState([]);
  const [option2, setOption2] = useState("");
  const [option3, setOption3] = useState("");
  const [tfvalue, setTfvalue] = useState(false);
  const [tfspecified, setTfspecified] = useState(false);
   const [currentPage, setCurrentPage] = useState(1);
   const [selectedOption, setSelectedOption] = useState("");
   const [isTimerDone, setIsTimerDone] = useState(false);
   //const [category,setCategory]=useState("");
   //const qcategory= location.state?.qcat;
   //const tQuestion=location.state?.totalquest;
  const question2=[...questions]
   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
   const filteredQuestions = questions.filter(qns => qns.qcat === category);
   let currentQuestion="";
   if (filteredQuestions.length === 0) {
      // myVariable is undefined or undeclared
      
    }
    else{
   console.log(filteredQuestions);
   currentQuestion= filteredQuestions[currentQuestionIndex];
   console.log(currentQuestion);
    }
   let filteredOptions = [];
   if (typeof currentQuestion === 'undefined') {
      // myVariable is undefined or undeclared
      
    }
    else{
        filteredOptions = options.filter(opt => opt.mcqId === currentQuestion._id);

    }
  // const currentOptions = options.filter(
  //   (opt) => opt.questionId === currentQuestion._id
  // );
  const [userAnswers, setUserAnswers] = useState([]);
   //const [options, setOptions] = useState([]);
  console.log(questions); 
  const [answers, setAnswers] = useState({}); // {0: "4", 1: "Paris", ...}
  //const selectedAnswer = answers[currentQuestionIndex] || ""
     const startIndex = (currentPage - 1) * itemsPerPage;
     const endIndex = startIndex + itemsPerPage;
     const currentPageData = questions.slice(startIndex, endIndex);
     const navigate = useNavigate();
     const [selectionHistory, setSelectionHistory] = useState([]);
    
   const selectedAnswer = userAnswers.find(
    (ans) => ans.questionId === currentQuestion?._id
  )?.selectedOption;

  const handleAnswerChange = (selectedOption,optid) => {

    const updatedAnswer = {
      questionId: currentQuestion._id,
      optid,
      selectedOption
    };

    setUserAnswers((prev) => {
      const existsIndex = prev.findIndex(
        (ans) => ans.questionId === currentQuestion._id
      );
      if (existsIndex !== -1) {
        const copy = [...prev];
        copy[existsIndex] = updatedAnswer;
        return copy;
      } else {
        return [...prev, updatedAnswer];
      }
    });
  };
  const handleNext = () => {
    setTimeLeft(10)
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    setTimeLeft(10)
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      setIsTimerDone(false)
    }
  };

  const handleSubmit = () => {
    console.log("Submitted Answers:", userAnswers);
    sessionStorage.removeItem("reloadCount");
    navigate('/results', { state: { userAnswer:userAnswers ,option:options,filteredQuestion:filteredQuestions,typeId:catId}});
    // Navigate to results or submit to server here
  };
    
 
  
  
  //   const renderOptions = async (f_id) => {
      
  //       const response2=await fetch("http://localhost:5000/api/questions/fetchalloptions",{
  //       method:'POST',
  //       headers:{
  //           'Content-Type':'application/json',
  //           'auth-token':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjg0ZWE2MTkyZTQ1YWQ3YjA5YjkxYzkzIn0sImlhdCI6MTc0OTk4NDc5M30.D2RvoKbAvAQ3q5tQzXWD5eJg9GdTotbSQJY-ucIUpV8'
  //       },
  //       body:f_id
  //       })
  //      const json2=await response2.json();
  //      json2.forEach(option => {
  //       return (
  //            <div className="form-check my-4">
  //         <input className="form-check-input" type="radio" value={option.optiontext} name="flexRadioDefault" id="flexRadioDefault1"/>
  //         <label className="form-check-label" htmlFor="flexRadioDefault1">
  //           {option.optiontext} 
  //         </label>
  //         </div>
  //         );
  //       })
       
    
  // };
  useEffect(() => {
    //console.log(quiz_id);
    //setCategory(localStorage.getItem('cat'))
    
    //  getQuestions(quiz_id);
    //  getOptions(quiz_id);
    //getQuizzesbyCat(category);
    //localStorage.setItem("totalquestion",quizzes.totalquestion)

    //getQuestions(qcategory);
     //getOptions();
     console.log(currentQuestion);
     console.log(questions)
    //  setQword(questions.qword);
    // setOption1(questions.qoption1);
    // setOption2(questions.qoption2); 
    // setOption3(questions.qoption3);
    // setTfvalue(questions.tfvalue);
    // setTfspecified(questions.setspecified);
    
    questions.forEach(obj => {
      
      //console.log(obj)
      //getOptions(obj._id);
      if(obj.tfspecified)
      {
        //console.log("abc")
        //console.log(obj.qnnum)
        setTotalanswers([...totalanswers,{
          "qnum":obj.qnnum,
          "canswer":obj.tfvalue
        }])
      }
      else{
        //console.log("def")
        setTotalanswers([...totalanswers,{
          "qnum":obj.qnnum,
          "canswer":obj.mulanswer
        }])
      }
    //   setQnum(qnum+1);
    //    const form = document.getElementById('myForm');
    //    const selectedRadioButton = form.querySelector('input[type="radio"]:checked');
    //    if (selectedRadioButton) {
    //   const selectedValue = selectedRadioButton.value;
    //   setResults([...results,  {qnum:qnum,answer:selectedValue}]);
    //   } else {
      
    //   setResults([...results,  {qnum:qnum,answer:""}]);
    // }
      //let abc=obj.qword;
      //setQword(obj.qword);
      //setOption1(obj.qoption1);
    //  // Accesses the 'name' property
    // console.log(option1); // Accesses the 'value' property
    //console.log(qword)
  });
    //console.log(qword)
    //console.log(questions)let timer = null;
    if (timeLeft === 0) {
      //onTimeUp(); // Call a function to move to the next question or handle submission
      if(currentQuestionIndex > filteredQuestions.length-2)
    {
      //if (mySubmitRef.current) {
      //mySubmitRef.current.disabled = false;
      setIsTimerDone(true);
      
      return;
    }
    else{
      handleNext() 
      setTimeLeft(10)
      return; // Stop the timer
    }
      
    }

    const timer = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);
    // if (timeLeft > 0) {
    //   timer = setInterval(() => {
    //     setTimeLeft(prev => prev - 1);
    //   }, 1000);
    // } else if (timeLeft === 0) {
      
      //if(count < 1)
      //{
        //setIsActive(false);
        //alert("Time's up!");
         //navigate('/results', { state: { result: results, totalans: totalanswers,TotalQuestion:totalQuestion } });
      //}
      //setCount(count+1);
      
      // You can trigger quiz submission or auto move to result page here
    //}
  
    return () => clearInterval(timer); // Clean up interval on component unmount
  }, [timeLeft,questionDuration]);
  // },[]);
//  //
 


  const isButtonDisabled = !selectedAnswer && !isTimerDone
  return (
    <div className="container my-3">
      <div className="row my-3">
      <div className='container'>
        {console.log(currentQuestion)}
        {typeof currentQuestion.qword === 'undefined' && 'No questions for this quiz'}
        <h3>{currentQuestion.qword}</h3>
        {filteredOptions.map((opt, idx) => (
            <div className="form-check my-4">
            <input className="form-check-input" type="radio" value={opt.optiontext} name="answer" checked={selectedAnswer === opt.optiontext} onChange={() => handleAnswerChange(opt.optiontext,opt._id)}/>
            <label className="form-check-label" htmlFor="flexRadioDefault1">
              {opt.optiontext} 
            </label>
            </div>
          
        ))}

      {/* {currentQuestion.tfspecified && (
        <>
        <div className="form-check my-4">
        <input className="form-check-input" type="radio" value="true" name="answer" id="flexRadioDefault1" checked={selectedAnswer === "true"} onChange={() => handleAnswerChange("true")}/>
        <label className="form-check-label" htmlFor="flexRadioDefault1">
           True
        </label>
        </div>
        <div className="form-check my-4">
        <input className="form-check-input" type="radio" value="false"  name="answer" id="flexRadioDefault2" checked={selectedAnswer === "false"} onChange={() => handleAnswerChange("false")}/>
        <label className="form-check-label" htmlFor="flexRadioDefault2">
          False 
        </label>
        </div>
        </>
      )} */}


      
        {/* { console.log(questions.length) } */}
      </div>
        </div>
        
        
        <div className="container d-flex justify-content-between">
        
        <div><button type="button" onClick={handlePrevious}  disabled={currentQuestionIndex === 0 } className="btn btn-dark">
          &larr; Previous
        </button>
        </div>
        <h3 style={{ marginTop: '5px' }} >Time Left : {timeLeft} seconds</h3>
        <div>
        {currentQuestionIndex < filteredQuestions.length - 1 ? (
        <>
          <button
            onClick={handleNext}
            type="button"
            style={{ marginLeft: '10px' }}
            disabled={!selectedAnswer}
            className="btn btn-dark"
          >
            Next &rarr;
          </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            
            disabled={isButtonDisabled}
            className="btn btn-dark"
          >
            Submit
          </button>
        )}
      </div>
      
      </div>
        {/* <div>
        {results.map(result => (
           <div>
             <label>{result.qnum}: </label>
             <label>{result.answer}</label>
           </div>
         ))}
         </div> */}
         {/* <div>
        {filteredQuestions.map(tanswer => (
           <div>
             <label>{tanswer}: </label>
             
           </div>
         ))}
         </div>  */}
      </div>
  )
}

export default Questions
