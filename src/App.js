import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate
} from "react-router-dom";
import Navbar from './components/Navbar';
import { Home } from './components/Home';
import About from './components/About';
import QuizState from './context/quizzes/QuizState';
//import Alert from './components/Alert';
//import Login from './components/Login';
//import Signup from './components/Signup';
import { useState,useEffect } from 'react';
import MainLayout from './components/MainLayout';
import Quiz from './components/Quiz';
import Questions from './components/Questions';
import QuestionsState from './context/quizzes/QuestionsState';
import Results from './components/Results';
import User from './components/User';
import Alert from './components/Alert';
import Login from './components/Login';
import Signup from './components/Signup';
import Admin from './components/Admin';
import Dashboard from './components/Dashboard';
import AdminQuestions from './components/AdminQuestions';
import AdminQuizzes from './components/AdminQuizzes';
import AddAdminQuestions from './components/AddAdminQuestions';
import ViewAdminQuestions from './components/ViewAdminQuestions';
import ViewAdminQuizzes from './components/ViewAdminQuizzes';
import AddAdminQuizzes from './components/AddAdminQuizzes';
import EditAdminQuestions from './components/EditAdminQuestions';
import './styles/LandingPage.css';
import EditAdminQuizzes from './components/EditAdminQuizzes';
import Reports from './components/Reports';

function App() {
  const [alert,setAlert]=useState(null);
  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(()=>{
      setAlert(null);
    },1500);
  }
  const location = useLocation();
  const navigate= useNavigate();
  //code to redirect to home page on reload at any other page
  useEffect(() => {
    if (location.pathname !== "/") {
      navigate("/");
    }
  }, []);
  
  return (
    <>
    <QuestionsState>
      <QuizState>
        {/* <Alert alert={alert}/> */}
        {/*<Router> */}
        <div className="container"  style={{ maxWidth: "100vw",paddingLeft:"0px",paddingRight:"0px" }}>
          <Routes>
            <Route exact path="/admin" element={<Admin/>} >
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="questions" element={<AdminQuestions />} />
              <Route path="quizzes" element={<AdminQuizzes />} />
              <Route path="reports" element={<Reports />} />
              <Route path="questions/addquestion" element={<AddAdminQuestions />} />
              <Route path="questions/getquestion" element={<ViewAdminQuestions />} />
              <Route path="questions/editquestion" element={<EditAdminQuestions />} />
              <Route path="quizzes/getquiz" element={<ViewAdminQuizzes />} />
              <Route path="quizzes/addquiz" element={<AddAdminQuizzes/>} />
              <Route path="quizzes/editquiz" element={<EditAdminQuizzes />} />
            </Route>
             
          </Routes>
        </div>
          
          
          {/* <Alert alert={alert}/> */}
            <div className="container" style={{ maxWidth: "100vw" }}>
              
              <Routes>
                    <Route element={<MainLayout />}>
                      <Route exact path="/" element={<Home/>} />
                      <Route exact path="/home" element={<Home/>} />
                      {/* <Route exact path="/admin" element={<Admin showAlert={showAlert}/>} /> */}
                      <Route exact path="/about" element={<About />}/>
                      <Route exact path="/quiz" element={<Quiz/>}/>
                      <Route exact path="/questions" element={<Questions/>}/>
                      <Route exact path="/results" element={<Results/>}/>
                      {/* <Route exact path="/login" element={<Login showAlert={showAlert}/>} />
                      <Route exact path="admin/login" element={<Login showAlert={showAlert}/>} />
                      <Route exact path="/signup" element={<Signup showAlert={showAlert}/>}/> */}
                      <Route exact path="/login" element={<Login/> }/>
                      <Route exact path="admin/login" element={<Login/>} />
                      <Route exact path="/signup" element={<Signup/>}/>
                    </Route>
                    {/* <Route exact path="/login" element={<Login showAlert={showAlert}/>} />
                    <Route exact path="/signup" element={<Signup showAlert={showAlert}/>}/> */}
              </Routes>
            </div>
            
          {/*</Router> */}
          
      </QuizState>
      </QuestionsState>
    </>
  );
}

export default App;

