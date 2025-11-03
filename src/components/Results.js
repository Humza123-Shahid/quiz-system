import React,{ useState,useEffect,useContext,useRef} from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import questionContext from '../context/quizzes/questionContext'
import quizContext from '../context/quizzes/quizContext'

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  //const results= location.state?.result;
  //const qcategory= location.state?.category;
  const userAnswers=location.state?.userAnswer;
  const allOptions=location.state?.option;
  const filteredQuestions=location.state?.filteredQuestion;
   const catId=location.state?.typeId;
  const qcontext=useContext(quizContext);
  const {quizzes,getQuizzesbyCat}=qcontext;
  //const TotalQuestions= location.state?.TotalQuestion;
  //const TotalQuestions= localStorage.getItem("totalquestion");
  const context=useContext(questionContext);
  const {getQuestions,getOptions}=context;
  const [totalMarks, setTotalMarks] = useState(0);
  const [totalResults, setTotalResults] = useState([]);
  //let marks=0;
   const [totalScore, setTotalScore] = useState(0);
  //const category=localStorage.getItem('cat');
  // const results= location.state?.result;
   const [category,setCategory]=useState("");
  //const TotalQuestions= quizzes.totalquestion;
  const TotalQuestions= 15;
  const percentage = ( totalMarks/TotalQuestions ) * 100;
  const incorrectAnswers=TotalQuestions-totalMarks;
  //const catId=localStorage.getItem('typeId');
  const hasSaved = useRef(false);
  const setResults=async(quiz_id,question_id,answer_id,isCorrect)=>{
    const response=await fetch("http://localhost:5000/api/results/submitquestion-answers",{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
        body:JSON.stringify({quiz_id,question_id,answer_id,isCorrect})
      });
      const json=await response.json()
  }
  useEffect(() => {
    const scategory=localStorage.getItem('cat');
       getQuizzesbyCat(scategory);
         //const isReloaded = window.performance.navigation.type === 1;
      const reloadCount = parseInt(sessionStorage.getItem("reloadCount") || "0", 10);
       //const navEntries = performance.getEntriesByType("navigation");
       // const isReloaded = navEntries[0]?.type === "reload";
       if (hasSaved.current) return;
       
  if(reloadCount < 1)
  {
     let score = 0;
    filteredQuestions.forEach(question => {

  // Find user answer for this question
  const userAnswerObj = userAnswers.find(ans => ans.questionId === question._id);
  const userAnswer = userAnswerObj?.selectedOption || "No Answer";
  const optionid=userAnswerObj?.optid
  // Find correct option for this question
  const correctOption = allOptions.find(opt => opt.mcqId === question._id && opt.isCorrect);
  const correctAnswer = correctOption?.optiontext || "No correct answer";
  // Compare
  const isCorrect = userAnswer === correctAnswer;
  if(isCorrect)
  {
    score += 1;
    
    setResults(catId,question._id,optionid,true)
  }
  else{
    
    setResults(catId,question._id,optionid,false)
  }
  })
  setTotalScore(score);
  }
  
  hasSaved.current = true;
 sessionStorage.setItem("reloadCount", (reloadCount + 1).toString());
    });
  //   useEffect(() => {
  //   // Replace current page in history so that user can't go back
  //   navigate('/results', { replace: true }, );
  // }, [navigate]);
  useEffect(() => {
    // This ensures the user can't go back using browser back button
    const handlePopState = () => {
      console.log("abc");
      navigate('/', { replace: true });
    };

    window.addEventListener('popstate', handlePopState);

    // Clean up listener on unmounts
  }, [navigate]);

  
  
  
//    const runCompare = () => {
//         results.forEach((element, index, array) => {
//             console.log(element.qnnum);
//             questions.forEach(obj => {
                
//                 console.log(obj.qnnum);
//                 if(obj.qnnum===element.qnum)
//                 {
//                     if(obj.tfspecified)
//                     {
//                         if(obj.tfvalue===element.answer)
//                         {
//                             console.log("aaa");
//                             setTotalMarks(totalMarks+1)
//                         }
//                     }
//                     else
//                     {
//                     if(obj.mulanswer===element.answer)
//                     {
//                         console.log("dddd");
//                         setTotalMarks(totalMarks+1)
//                     }
//                     }
                    
                    
//                 }
// });
//         });
    
       
//   };
  const containerStyle = {
    backgroundColor: '#fff',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '448px', /* Equivalent to max-w-md */
    textAlign: 'center',
    transition: 'transform 0.3s ease-in-out',
    cursor: 'default',
  };

  const containerHoverStyle = {
    transform: 'scale(1.02)',
  };

  const headingStyle = {
    fontSize: '3rem', /* Equivalent to text-4xl */
    fontWeight: '800', /* Equivalent to font-extrabold */
    color: '#374151', /* Equivalent to text-gray-800 */
    marginBottom: '24px', /* Equivalent to mb-6 */
    animation: 'fadeIn 1s ease-out forwards',
  };

  const sectionMarginStyle = {
    marginBottom: '32px', /* Equivalent to mb-8 */
    display: 'flex',
    flexDirection: 'column',
    gap: '16px', /* Equivalent to space-y-4 */
  };

  const resultItemStyle = {
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const scoreItemBg = { backgroundColor: '#ede9fe' }; /* Equivalent to bg-purple-100 */
  const scoreText = { color: '#6d28d9', fontSize: '1.25rem', fontWeight: '600' }; /* text-purple-800, text-xl, font-semibold */
  const scoreValue = { color: '#5b21b6', fontSize: '1.875rem', fontWeight: 'bold' }; /* text-purple-900, text-3xl, font-bold */

  const correctItemBg = { backgroundColor: '#dcfce7' }; /* Equivalent to bg-green-100 */
  const correctText = { color: '#166534', fontSize: '1.125rem' }; /* text-green-800, text-lg */
  const correctValue = { color: '#14532d', fontSize: '1.5rem', fontWeight: 'bold' }; /* text-green-900, text-2xl, font-bold */

  const incorrectItemBg = { backgroundColor: '#fee2e2' }; /* Equivalent to bg-red-100 */
  const incorrectText = { color: '#991b1b', fontSize: '1.125rem' }; /* text-red-800, text-lg */
  const incorrectValue = { color: '#7f1d1d', fontSize: '1.5rem', fontWeight: 'bold' }; /* text-red-900, text-2xl, font-bold */

  const totalItemBg = { backgroundColor: '#dbeafe' }; /* Equivalent to bg-blue-100 */
  const totalText = { color: '#1e40af', fontSize: '1.125rem' }; /* text-blue-800, text-lg */
  const totalValue = { color: '#1e3a8a', fontSize: '1.5rem', fontWeight: 'bold' }; /* text-blue-900, text-2xl, font-bold */


  const buttonStyle = {
    width: '100%',
    background: 'linear-gradient(to right, #3b82f6, #9333ea)', /* Blue to Purple gradient */
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '9999px', /* Equivalent to rounded-full */
    fontSize: '1.125rem', /* Equivalent to text-lg */
    fontWeight: '600', /* Equivalent to font-semibold */
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease-in-out',
    outline: 'none',
  };

  const buttonHoverStyle = {
    background: 'linear-gradient(to right, #2563eb, #7c3aed)', /* Darker gradient on hover */
    transform: 'scale(1.02)',
  };

  return (
    <div style={{
      minHeight: '100vh', // Ensures the container takes full viewport height
      background: 'linear-gradient(to bottom right, #8e2de2, #4a00e0)', /* Purple to Indigo Gradient */
      display: 'flex', // Enables flexbox
      alignItems: 'center', // Centers content vertically in the flex container
      justifyContent: 'center', // Centers content horizontally in the flex container
      padding: '16px',
      fontFamily: '"Inter", sans-serif',
      boxSizing: 'border-box'
    }}>
    <div
      style={containerStyle}
      onMouseEnter={(e) => e.currentTarget.style.transform = containerHoverStyle.transform}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <style>
        {`
          /* Keyframe for fade-in animation */
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          /* Apply Inter font, falling back to system sans-serif */
          body {
            font-family: "Inter", sans-serif;
          }
          /* Responsive adjustments for smaller screens */
          @media (max-width: 600px) {
            .quiz-results-container {
              padding: 20px;
              border-radius: 10px;
            }
            .quiz-results-heading {
              font-size: 2.5rem;
            }
            .result-item-value {
              font-size: 1.25rem;
            }
            .try-again-button {
              padding: 10px 20px;
              font-size: 1rem;
            }
          }
        `}
      </style>
      <h1 style={headingStyle}>
        Quiz Completed!
      </h1>
    
      
      {/* {quizzes.map(quiz => (      */}
      <div style={sectionMarginStyle}>
        {/* Score Display */}
        <div style={{ ...resultItemStyle, ...scoreItemBg }}>
          <span style={scoreText}>Your Score:</span>
          <span style={scoreValue}>{(( totalScore/filteredQuestions.length ) * 100).toFixed(2)}%</span>
        </div>

        {/* Correct Answers */}
        <div style={{ ...resultItemStyle, ...correctItemBg }}>
          <span style={correctText}>Correct Answers:</span>
          <span style={correctValue}>{totalScore}</span>
        </div>

        {/* Incorrect Answers */}
        <div style={{ ...resultItemStyle, ...incorrectItemBg }}>
          <span style={incorrectText}>Incorrect Answers:</span>
          <span style={incorrectValue}>{filteredQuestions.length-totalScore}</span>
        </div>

        {/* Total Questions */}
        <div style={{ ...resultItemStyle, ...totalItemBg }}>
          <span style={totalText}>Total Questions:</span>
          <span style={totalValue}>{filteredQuestions.length}</span>
        </div>
      </div>
      {/* ))} */}
      {/* Try Again Button */}
      {/* <button
        onClick={onTryAgain}
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = buttonHoverStyle.background;
          e.currentTarget.style.transform = buttonHoverStyle.transform;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = buttonStyle.background;
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        Try Again
      </button> */}
    </div>
     {/* <div>
        {quizzes.map(quiz => (
           <div>
             <label>abc:{quiz.totalquestion}: </label>
             <label>abc:{quiz.type}</label>
           </div>
         ))}
         </div> */}
    </div>
    
  );
}
    // <div >
    //    <div  style={{
    //     display: 'flex',
    //     flexDirection: 'column',
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     height: '100vh',// full viewport height
    //   }}>

        {/* {questions.map((question)=>(
        <div key={question.id}>
          
        {results.map((result) => (
          <div>
            <h1>
          {!question.tfspecified
          ?'abc'
          :!question.qnnum=== result.qnum
          ?'abc'
          :!question.mulanswer===result.answer
          ?'abc'
          :setTotalMarks(totalMarks+1)}
            </h1>
          </div>
        ))}
        </div>
      ))} */}
        {/* // return (
        //     {question.qnnum===1? (
        //     // If isAdmin is true, check status
        //     status === 'active' ? (
        //     <p>Admin: User is active</p>
        //     ) : (
        //     <p>Admin: User is inactive</p>
        //     )
        // ) : (
        //     // If isAdmin is false, show general message
        //     <p>Regular user</p>
        // )
        // }
            
                

        // ); */}
        
      
      {/* <h1 >Your Score is :</h1>

      <h3>{percentage.toFixed(2)}%</h3> */}
      {/* <button onClick={() => runCompare()}>Get Results</button> */}
        {/* {results.map((result) => (
            <div>
              <label>{result.qnum}: </label>
              <label>{result.answer}</label>
            </div>
        ))} */}
        {/* {questions.map((question) => (
            <div>
              <label>{question.qnnum}: </label>
              
            </div>
        ))} */}
    //      </div> 
    // </div>
 

export default Results
