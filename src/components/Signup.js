import React, { useState,useEffect,useRef,useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import quizContext from '../context/quizzes/quizContext'
import ErrorMessage from './ErrorMessage';

//const Signup = (props) => {
const Signup = (props) => {
  const context=useContext(quizContext);
    const {addQuiz}=context;
    const [showToast,setShowToast]=useState(false)
    const [msg,setMsg]=useState('')
    const [type,setType]=useState('')
  const [credentials,setCredentials] =useState({name:"",email:"",password:"",cpassword:""})
  const [category,setCategory]=useState([]);
  const [selectedUTValue, setSelectedUTValue] = useState('');
  const [selectedCTValue, setSelectedCTValue] = useState('');
  const [selectedCLValue, setSelectedCLValue] = useState('');
   //const btnRef = useRef(null); 
  const myInputRef = useRef(null);
  const myCatRef = useRef(null);
  const myClsRef = useRef(null);

  let navigate=useNavigate();
  const handleChangeUT = (event) => {
    setSelectedUTValue(event.target.value);
     
  };
  const handleChangeCT = (event) => {
    setSelectedCTValue(event.target.value);
     
  };
  const handleChangeCL = (event) => {
    setSelectedCLValue(event.target.value);
     
  };
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const user=selectedUTValue;
    //const category=selectedCTValue;
    const user_class=selectedCLValue;
    const {name,email,password,cpassword}=credentials

    //var user2 = document.getElementById("mySelectUser")[0].value;
    //console.log(user2.value);
    if (myInputRef.current) {
      if(myInputRef.current.value=="")
      {
        setShowToast(true);
        setMsg("Please select a user type")
        setType("error")
        setTimeout(()=>{
          setShowToast(false)
        },1500)
        //props.showAlert("Please select a user type","danger")
        return;
      }
      
    }
    if(myInputRef.current.value=="student")
    {
      // if (myCatRef.current) {
      // if(myCatRef.current.value=="")
      // {
      //   props.showAlert("Please select a Category","danger")
      //   return;
      // }
      
      // }
    if (myClsRef.current) {
      if(myClsRef.current.value=="")
      {
        setShowToast(true);
        setMsg("Please select a Class")
        setType("error")
        setTimeout(()=>{
          setShowToast(false)
        },1500)
        //props.showAlert("Please select a Class","danger")
        return;
      }
      
      }
    }
    if(password!=cpassword)
    {
      setShowToast(true);
        setMsg("Passwords do not match")
        setType("error")
        setTimeout(()=>{
          setShowToast(false)
        },1500)
      //props.showAlert("Passwords do not match","danger")
      return;
    }
    const response=await fetch("http://localhost:5000/api/auth/registeruser",{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({user,name,email,user_class,password,cpassword})
      });
      const json=await response.json()
      console.log(json);
      if(json.success)
      {
        
        
        localStorage.setItem('token',json.authtoken);
        //localStorage.setItem('cat',category);
        

        //props.showAlert("Account Created Successfully","success")
        if(user=="admin")
        {
          localStorage.setItem('utype',"admin");
           sessionStorage.setItem("reloaded", "false");
          navigate("/admin",{
          state: { signUpSuccess: true},
          replace: true, // optional: prevents back button returning to login
        });
        }
        else if(user=="student")
        {
        //   if(user_class=="1st"||user_class=="2nd"||user_class=="3rd")
        // {
        //   setCategory([])
        //   const newItems = ['General Knowledge','History'];
        //   setCategory(prevArray => [...prevArray, ...newItems]);
          
        // }
        // if(user_class=="4th"||user_class=="5th"||user_class=="6th")
        // {
        //   //  setCategory([...category, "General Knowledge"]);
        //   // setCategory([...category, "History"]);
        //   // setCategory([...category, "Sports"]);
        //   setCategory([])
        //   const newItems2 = ['General Knowledge','History', 'Sports'];
        //   setCategory(prevArray => [...prevArray, ...newItems2]);
        //   // setCategory(prevArray=>(prevArray,"History"));
        //   // setCategory(prevArray=>(prevArray,"Sports"));
        // }
        // if(user_class=="7th"||user_class=="8th"||user_class=="9th")
        // {
        //   setCategory([])
        //   const newItems3 = ['General Knowledge','History', 'Sports','Geography'];
        //   setCategory(prevArray => [...prevArray, ...newItems3]);
          
        // }
        // if(user_class=="10th"||user_class=="11th"||user_class=="12th")
        // {
        //   setCategory([])
        //   const newItems4 = ['General Knowledge','History', 'Sports','Geography','Science'];
        //   setCategory(prevArray => [...prevArray, ...newItems4]);  
        // }
          localStorage.setItem('utype',"student");
          localStorage.setItem('uclass',user_class);
          navigate("/",{
            state: { signUpSuccess: true ,class:user_class},
            replace: true, // optional: prevents back button returning to login
          });
        }
        
      }
      else{
          setShowToast(true);
        setMsg("Invalid Credentials")
        setType("error")
        setTimeout(()=>{
          setShowToast(false)
        },1500)
        //props.showAlert("Invalid Details","danger")
      }
      
    }
    const onChange=(e)=>{
      setCredentials({...credentials,[e.target.name]:e.target.value})
    }
  //  useEffect(() => {
  //   let totaldays=0;
  //     category.forEach(item => 
  //       {
  //         if(item=="General Knowledge")
  //         {
  //           totaldays=1;
  //         }
  //          if(item=="History")
  //         {
  //           totaldays=2;
  //         }
  //          if(item=="Sports")
  //         {
  //           totaldays=3;
  //         }
  //          if(item=="Geography")
  //         {
  //           totaldays=4;
  //         }
  //          if(item=="Science")
  //         {
  //           totaldays=5;
  //         }
  //         addQuiz(10,item,totaldays)});
  //   }, [category]);
  return (
    <div className='container mt-2'>
      <ErrorMessage showToast={showToast} msg={msg} type={type}/>
      <h2 className='ms-5'>Create an account to use Quiz System</h2>
       <form onSubmit={handleSubmit}>
        <div className='mx-5' style={{display:'flex'}}>
        <div className="mb-3" style={{width:'100%'}}>
          <label htmlFor="user" className="form-label">User Type</label>
          {/* <input type="text" className="form-control" id="user" name="user" onChange={onChange}  aria-describedby="emailHelp"/> */}
          <select id="mySelectUser" ref={myInputRef} style={{ width: '100%' }} name="user" value={selectedUTValue} onChange={handleChangeUT}>
            <option value="">-Select-</option>
            <option value="admin">Admin</option>
            <option value="student">Student</option>
          </select>
        </div>
        
        <div className="mb-3 ms-3" style={{width:'100%'}}>
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" name="name" onChange={onChange}  aria-describedby="emailHelp"/>
        </div>
        <div className="mb-3 ms-3" style={{width:'100%'}}>
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" name="email" onChange={onChange} aria-describedby="emailHelp"/>
          <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        </div>
        <div className='mx-5' style={{display:'flex'}}>
        
        <div className="mb-3" style={{width:'100%'}}>
          <label htmlFor="user_class" className="form-label">Class</label>
          {/* <input type="text" className="form-control" id="user" name="user" onChange={onChange}  aria-describedby="emailHelp"/> */}
          <select id="mySelect" ref={myClsRef} style={{ width: '100%' }} name="user_class" value={selectedCLValue} onChange={handleChangeCL}>
            <option value="">-Select-</option>
            <option value="1st">1st</option>
            <option value="2nd">2nd</option>
             <option value="3rd">3rd</option>
            <option value="4th">4th</option>
             <option value="5th">5th</option>
            <option value="6th">6th</option>
             <option value="7th">7th</option>
            <option value="8th">8th</option>
             <option value="9th">9th</option>
            <option value="10th">10th</option>
             <option value="11th">11th</option>
            <option value="12th">12th</option>
          </select>
        </div>
        <div className="mb-3 ms-3" style={{width:'100%'}}>
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" name="password" onChange={onChange} minLength={5} required/>
        </div>
        <div className="mb-3 ms-3" style={{width:'100%'}}>
          <label htmlFor="cpassword" className="form-label">Confirm Password</label>
          <input type="password" className="form-control" id="cpassword" name="cpassword" onChange={onChange} minLength={5} required/>
        </div>
        </div>
        {/* <div className='ms-5' style={{display:'flex'}}>
        
        </div> */}
        <button type="submit" className="ms-5 btn btn-primary">Sign Up</button>
      </form>
      {/* <div>
        {category.map(cat => (
           <div>
             <button ref={btnRef} style={{display:"none"}}onClick={()=>{
             addQuiz(10,cat)}}>add</button>
           </div>
         ))}
         </div> */}

         
    </div>
    // <div className="mb-3 ms-3" style={{width:'100%'}}>
    //       <label htmlFor="category" className="form-label">Category</label>
    //       {/* <input type="text" className="form-control" id="user" name="user" onChange={onChange}  aria-describedby="emailHelp"/> */}
    //       <select id="mySelect" ref={myCatRef} style={{ width: '100%' }} name="category" value={selectedCTValue} onChange={handleChangeCT}>
    //         <option value="">-Select-</option>
    //         <option value="general knowledge">General Knowledge</option>
    //         <option value="history">History</option>
    //          <option value="sports">Sports</option>
    //         <option value="geography">Geography</option>
    //          <option value="science">Science</option>
    //       </select>
    //   </div>
  )
}

export default Signup
