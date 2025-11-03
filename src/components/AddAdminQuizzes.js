
import React,{useState,useContext} from 'react'
import quizContext from '../context/quizzes/quizContext'
import ErrorMessage from './ErrorMessage';

const AddAdminQuizzes = () => {
    const context=useContext(quizContext);
    const {addQuiz,checkCategory}=context;
    const [showToast,setShowToast]=useState(false)
        const [msg,setMsg]=useState('')
        const [type,setType]=useState('')
    const [inputValue, setInputValue] = useState('');
    const [expiryValue, setExpiryValue] = useState('');
    const [selectedQzValue, setSelectedQzValue] = useState('General Knowledge');
     const [selectedCLValue, setSelectedCLValue] = useState('1st');

    const handleInputChange = (e) => {
    setInputValue(e.target.value); // <-- Get input value here
  };
  const handleExpiryChange = (e) => {
    setExpiryValue(e.target.value); // <-- Get input value here
  };
  const handleChangeQz = (event) => {
    setSelectedQzValue(event.target.value);
  };
   const handleChangeCL = (event) => {
    setSelectedCLValue(event.target.value);
     
  };
  const addQuizbyCat=async ()=>{
    const response=await fetch("http://localhost:5000/api/quizzes/checkcategorybyId",{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token'),
            'type':selectedQzValue,
            'qclass':selectedCLValue

        }
      });
      const json=await response.json()
     //const success=checkCategory(selectedQzValue)
    // console.log(success);
    console.log(json);
       if(json.success)
       {
        console.log("add")
          const success=addQuiz(selectedCLValue,inputValue,selectedQzValue,expiryValue)
          if(success)
          {
            setShowToast(true);
            setMsg("Quiz added successfully")
            setType("success")
            setTimeout(()=>{
              setShowToast(false)
            },1500)
          }
       }
       else{
        console.log("nothing")
          window.alert("You can not add quiz with same category and class")
       }

  }
  return (
    <div className='ms-3'>
    <ErrorMessage showToast={showToast} msg={msg} type={type}/>
    <div className="mb-3 my-3">
      <label htmlFor="mySelect">Select Quiz Type:</label>
      <select id="mySelect" value={selectedQzValue} onChange={handleChangeQz}>
        <option value="General Knowledge">General Knowledge</option>
        <option value="History">History</option>
        <option value="Sports">Sports</option>
        <option value="Geography">Geography</option>
        <option value="Science">Science</option>
      </select>
    </div>
    <div className="mb-3 my-3">
          <label htmlFor="user_class" className="form-label">Class:</label>
          {/* <input type="text" className="form-control" id="user" name="user" onChange={onChange}  aria-describedby="emailHelp"/> */}
          <select id="mySelect" name="user_class" value={selectedCLValue} onChange={handleChangeCL}>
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
      <div className="mb-3">
            <label htmlFor="quiz" className="form-label">Enter Total Questions:</label>
            <input type="number" className="form-control" id="quiz" value={inputValue} name="quiz" onChange={handleInputChange} />
      </div>
     <div className="mb-3">
            <label htmlFor="quiz" className="form-label">Quiz expiry in days:</label>
            <input type="number" className="form-control" id="quiz" value={expiryValue} name="quiz" onChange={handleExpiryChange} />
      </div>


      <button disabled={inputValue.length<1|| expiryValue.length<1} type="submit" className="btn btn-primary" onClick={() => {addQuizbyCat()}}>Add Quiz</button>
    </div>
  )
}

export default AddAdminQuizzes
