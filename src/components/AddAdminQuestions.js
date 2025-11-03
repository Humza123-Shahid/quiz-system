import React,{ useState, useEffect, useRef,useContext} from 'react'
import questionContext from '../context/quizzes/questionContext'
import ErrorMessage from './ErrorMessage';


const AddAdminQuestions = () => {
  const context=useContext(questionContext);
  const {questions,addQuestion}=context;
 const [selectedQzValue, setSelectedQzValue] = useState('History');
const [selectedQnValue, setSelectedQnValue] = useState('mcqs');
const [elements, setElements] = useState([]);
const [options, setOptions] = useState([]);
const [showToast,setShowToast]=useState(false)
    const [msg,setMsg]=useState('')
    const [type,setType]=useState('')
const [arrayitem, setArrayItem] = useState(0);
  const [input, setInput] = useState('');
const [textValue, setTextValue] = useState('Initial text')
const [selected, setSelected] = useState("");
const [inputValue, setInputValue] = useState('');
const [qcount, setQcount] = useState(1);
const [trueFalse, setTrueFalse] = useState('false');
const myInputRef = useRef(null);
 const [selectedOption, setSelectedOption] = useState({ index: null, value: null });

const handleInputChange = (e) => {
    setInputValue(e.target.value); // <-- Get input value here
  };

  const handleChangeQz = (event) => {
    setSelectedQzValue(event.target.value);
  };
  const handleChangeQn = (event) => {
    setSelectedQnValue(event.target.value);
    setSelected('');
    setSelectedOption({
        ...selectedOption,
        value: null
      });
    if(event.target.value!=="true/false")
    {
      setTrueFalse('false');
    }
  };
const handleClose = (indexToRemove) => {
  setOptions(prev => prev.filter((_, index) => index !== indexToRemove));
   //setSelected('');
   if(selectedOption.index==indexToRemove)
   {
    setSelectedOption({
        ...selectedOption,
        value: null
      });
   }
    
   
}
 const addOption = () => {
     if (myInputRef.current) {
        setOptions(prev => [...prev,myInputRef.current.value]);
        setInput('');
  
     }

  //const textInput = document.getElementById("option1");

    // if (input.trim()) {
 
    //}
  };
const submitOption = () => {
    const textInput = document.getElementById("option1");
     //const  addoption= document.getElementById("option");
    //addoption.style.display = "none";
     setOptions(prev => [
      ...prev,
      
      <div id='newoption' className='d-flex my-3'>
            {/* <label htmlFor='option1' className='form-label'>Option 1:</label> */}
            <input className="form-check-input" type="radio" value="option1" style={{marginTop: '10px',marginRight:'5px'}} name="flexRadioDefault" id="flexRadioDefault1"/>
            {/* <label>{textInput.value}</label>  */}
             <input type='text' className='form-control' value={textInput.value} style={{width:"50%"}} id='option1' name='option1'/>

            <button 
              onClick={() => handleClose(prev.length-1)}
              style={{
                background: 'none',
                backgroundColor:'red',
                color:'white',
                marginLeft:'20px',
                marginBottom:'10px',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer'
              }}
            >
              &times;
            </button>
     </div>
    ]);
    // document.getElementById('newoption').innerHTML ='<label htmlFor="option1" className="form-label">Option 1:</label>'
    //        +'<input className="form-check-input" type="radio" value="option1" name="flexRadioDefault" id="flexRadioDefault1"/>'
    //        +<label>{textInput.value}</label>
}
const handleChange = (index, newValue) => {
    setOptions(prev =>
      prev.map((item, i) => (i === index ? newValue : item))
    );
    if(selectedOption.index==index)
    {
      setSelectedOption({
        ...selectedOption,
        value: null
      });
    }
    
  };
 const handleSelect = (index, value) => {
    setSelectedOption({ index, value })
    //console.log(selected);
  };
   const handleTFSelect = (e) => {
     //setTrueFalse(e.target.value);
      setSelected(e.target.value);
    //console.log(setTrueFalse);
  };
  const AddQuestionTF = () => {
     //setTrueFalse(e.target.value)
      const success=addQuestion(selectedQzValue,inputValue,[],selected,'true');
      console.log(success);
      if(success)
      {
        setShowToast(true);
         setMsg("Question added successfully")
         setType("success")
         setTimeout(()=>{
          setShowToast(false)
         },1500)
        
      }

    //console.log(setTrueFalse);
  };
  const AddQuestionNTF = () => {
     //setTrueFalse(e.target.value);
      const success=addQuestion(selectedQzValue,inputValue,options,selectedOption.value,'false');
      console.log(success);
      if(success)
      {
        console.log("abc")
        setShowToast(true);
         setMsg("Question added successfully")
         setType("success")
         setTimeout(()=>{
          setShowToast(false)
         },1500)
        
      }

    //console.log(setTrueFalse);
  };
  useEffect(() => {
    const storedCount = localStorage.getItem("qcount");
    if (storedCount !== null) {
      setQcount(Number(storedCount));
    }
  }, []);

  // Save count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("qcount", qcount);
  }, [qcount]);

  return (
    <div className='ms-3'>
    <ErrorMessage showToast={showToast} msg={msg} type={type}/>
    <form>
    <div className="mb-3 my-3">
      <label htmlFor="mySelect">Select Quiz Category:</label>
      <select id="mySelect" value={selectedQzValue} onChange={handleChangeQz}>
        <option value="History">History</option>
        <option value="General Knowledge">General Knowledge</option>
        <option value="Sports">Sports</option>
        <option value="Geography">Geography</option>
        <option value="Science">Science</option>
      </select>
    </div>
      <div className="mb-3">
            <label htmlFor="question" className="form-label">Enter Question:</label>
            <input type="text" className="form-control" id="question" value={inputValue} name="question" onChange={handleInputChange} />
      </div>
    <div className="mb-3">
      <label htmlFor="mySelect">Select Question Category:</label>
      <select id="mySelect" value={selectedQnValue} onChange={handleChangeQn}>
        <option value="mcqs">MCQS</option>
        <option value="true/false">True/False</option>
      </select>
    </div>
    </form>
    {selectedQnValue=="true/false"? 

    <div className="mb-3">

      <div className="form-check my-4">
        <input className="form-check-input" type="radio" value="true" onChange={handleTFSelect} name="flexRadioDefault" id="flexRadioDefault2"/>
        <label className="form-check-label" htmlFor="flexRadioDefault2">
            True 
        </label>
        </div>
        <div className="form-check my-4">
        <input className="form-check-input" type="radio" value="false" onChange={handleTFSelect} name="flexRadioDefault" id="flexRadioDefault2"/>
        <label className="form-check-label" htmlFor="flexRadioDefault2">
            False 
        </label>
        </div>
            {/* <label htmlFor="answer" className="form-label">Answer:</label>
            <input type="text" className="form-control" id="answer" name="answer"/> */}
      </div>
      :<>
       <div className='d-flex'>
        <input type='text' ref={myInputRef} value={input}  onChange={(e) => setInput(e.target.value)}  placeholder="Add new option" className='form-control' style={{width:"50%"}} id='option1' name='option1'/>
        <button onClick={addOption}>Add Option</button>
       </div>
       <div style={{ marginTop: '20px' }}>
        {options.map((option, index) => (
          <>
          <div className='d-flex my-3'>
            <input className="form-check-input" type="radio" value={option} checked={selectedOption.value== option && index==selectedOption.index} onChange={(e) =>handleSelect(index, option)} style={{marginTop: '10px',marginRight:'5px'}} name="flexRadioDefault" id="flexRadioDefault1"/>
            {/* <label>{textInput.value}</label>  */}
             <input type='text' className='form-control' value={option} style={{width:"50%"}} id='option1' onChange={(e) => handleChange(index, e.target.value)} name='option1' minLength={1} required/>
             {/* <span>{option}</span> */}
            <button 
              onClick={() => handleClose(index)}
              style={{
                background: 'none',
                backgroundColor:'red',
                color:'white',
                marginLeft:'20px',
                marginBottom:'10px',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer'
              }}
            >
              &times;
            </button>
            </div>
        </>
        ))}
      </div>
       {/* <div id="option">{elements}</div>
       <div>{options}</div> */}
     </>
     
    }
      {selectedQnValue=="true/false"?

      <button disabled={selected.length<1 || inputValue.length<1} type="submit" className="btn btn-primary" onClick={() => {AddQuestionTF()}}>Add Question</button>
      :<button disabled={selectedOption.value==null || inputValue.length<1} type="submit" className="btn btn-primary" onClick={() => {AddQuestionNTF()}}>Add Question</button>
      }
    </div>
  )
}

export default AddAdminQuestions
