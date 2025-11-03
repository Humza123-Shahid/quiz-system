import React ,{ useEffect, useState, useContext} from 'react'
import backgroundImage from '../images/background-image2.jpg';
import Quizzes from './Quizzes';
import { useNavigate, useLocation} from 'react-router-dom';
import ErrorMessage from './ErrorMessage';
import quizContext from '../context/quizzes/quizContext'
import '../styles/LandingPage.css';

export const Home = (props) => {
   const location = useLocation();
    const context=useContext(quizContext);
    const {quizzes,getQuizzesbyCat}=context;
    const {showAlert}=props
    const [showToast,setShowToast]=useState(false)
    const [msg,setMsg]=useState('')
    const [type,setType]=useState('')
    const [category,setCategory]=useState("");
     const navigate = useNavigate();
  useEffect(()=>{
    
      if(localStorage.getItem('token')){
        
        const scategory=localStorage.getItem('cat');
        console.log(scategory);
        setCategory(scategory);
        console.log(category);
        //getQuizzesbyCat("Science");
        // quizzes.forEach(function(quiz) {
        //   localStorage.setItem('typeId',quiz._id);
        // })
        if(localStorage.getItem('utype')=="admin")
        {
          navigate("/admin");
        }
        if (location.state?.loginSuccess) { 
          setShowToast(true);
          setMsg("Logged in Successfully")
          setType("success")
          setTimeout(()=>{
            setShowToast(false)
          },1500) 
          //localStorage.setItem('showLoginToast', 'false');
           window.history.replaceState({}, document.title); 
         }
         else if(location.state?.signUpSuccess)
         {
          setShowToast(true);
          setMsg("Account Created Successfully")
          setType("success")
          setTimeout(()=>{
            setShowToast(false)
          },1500)
         }
        }
      else
      {
        navigate("/login");
      }
      
    },[])
    
  // const handleClick = () => {
  //   navigate('/quiz');
  // };
  const handleClick = () => {
        //console.log(quizzes)
         //localStorage.setItem('typeId',quizzes._id);
       // quizzes.forEach(function(quiz) {
          
            //console.log(item); // Prints each fruit
            //navigate('/questions' ,{ state: { qcat: quiz.type}})
        navigate('/quiz',{
            state: { qclass:location.state?.class}
          });
       //});
      //  quizzes.forEach(function(quiz) {
      //       //console.log(item); // Prints each fruit
      //       navigate('/questions' ,{ state: { qcat: category, quizid: quiz._id}})

      //  });
    
    
  };
  return (
    <>
       <ErrorMessage showToast={showToast} msg={msg} type={type}/>
      <div className="landing-page-container">
      {/* Optional: Add an overlay for better text readability on dynamic backgrounds */}
      <div className="background-overlay"></div>

      <header className="hero-section">
        <h1 className="hero-headline">Challenge Your Mind. Master New Topics.</h1>
        <p className="hero-subheadline">
          Explore hundreds of interactive quizzes across science, history, pop culture, and more!
          Unlock your potential.
        </p>
        <div className="cta-buttons">
          <button className="primary-cta-btn" onClick={handleClick}>
            Start Your Quiz
          </button>
        </div>
      </header>

      {/* Optional: Feature Highlights Section */}
      <section id="features" className="features-section">
        <div className="feature-item">
          <i className="icon-globe">🧠</i>
          <h3>Diverse Categories</h3>
          <p>From tech to trivia, find quizzes on every subject.</p>
        </div>
        <div className="feature-item">
          <i className="icon-chart">📈</i>
          <h3>Track Progress</h3>
          <p>Monitor your scores and see how much you're learning.</p>
        </div>
        
      </section>

      {/* Basic Footer (Optional) */}
    </div>
      {/* <Quizzes showAlert={showAlert}/> */}
       {/* <div>
        {quizzes.map(quiz=> (
           <div>
             <label>id: </label>
             <label>{quiz._id}</label>
           </div>
         ))}
         </div> */}
    
    </>
  )
}

