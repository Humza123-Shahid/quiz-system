import React,{ useState, useEffect, useRef,useContext} from 'react'
import { useLocation } from 'react-router-dom';
import questionContext from '../context/quizzes/questionContext'
import ErrorMessage from './ErrorMessage';

const EditAdminQuestions = () => {
    const context=useContext(questionContext);
  const {questions,editQuestion,options,getOptions}=context;
    
    const location = useLocation();
    const Question=location.state?.questions || {};
  //const allOptions=location.state?.option;
const [selectedQzValue, setSelectedQzValue] = useState(Question.qcat);
const [selectedQnValue, setSelectedQnValue] = useState('');
//const userOptions = allOptions.filter(options => options.mcqId == Question._id);
//{Question.tfSpecified?setSelectedQnValue("true/false"):setSelectedQnValue("mcqs")}
const [showToast,setShowToast]=useState(false)
    const [msg,setMsg]=useState('')
    const [type,setType]=useState('')
  const [selectedOption, setSelectedOption] = useState({ index: null, value: null });
  //setSelectedOption({ index1, correctvalue })
    const [qoptions, setqOptions] = useState([]);
    const [filteredOptions, setFilteredOptions] = useState([]);
      const [input, setInput] = useState('');
    const [selected, setSelected] = useState('');
    const [inputValue, setInputValue] = useState(Question.qword);
    const [Qna,setQna]=useState(false)
    const [trueFalse, setTrueFalse] = useState('false');
    const myInputRef = useRef(null);
    useEffect(()=>{
     getOptions();
     const getQuestionAnswers=async()=>{
     const response=await fetch(`http://localhost:5000/api/results/getquestion-answers/${Question._id}`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'auth-token':localStorage.getItem('token')
        },
      })
       const json=await response.json()
       console.log(json);
       setQna(json.exists);
    }
      getQuestionAnswers();
    },[])
    useEffect(() => {
        // 2. When users data is updated, filter it
        if (options && options.length > 0) {
          const qoptions = options.filter(option => option.mcqId == Question._id);
          setFilteredOptions(qoptions);
        }
        
      }, [options]);
useEffect(() => {
    if (Question.tfspecified==true) {
            setSelectedQnValue("true/false")
            let correctvalue='';
            filteredOptions.forEach((item,index) => {
                    if(item.isCorrect)
                    {
                        correctvalue=item.optiontext;
                    }
                });
                setqOptions([]);
                setSelected(correctvalue);
            
          } else 
            {
                setSelectedQnValue("mcqs")
                const collected = [];
                let index1=null;
                let correctvalue=null;
                filteredOptions.forEach((item,index) => {
                    if (item.optiontext) {
                    collected.push({optId:item._id,optText:item.optiontext});
                    }
                    if(item.isCorrect)
                    {
                        index1=index;
                        correctvalue=item.optiontext;
                    }
                });
            setSelectedOption({index:index1,value:correctvalue})
            setqOptions(collected);
          
  }
 
  
}, [filteredOptions]);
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
  // console.log(Qna.answer_id)
  // console.log(qoptions[indexToRemove].optId)
  // if(Qna.answer_id==qoptions[indexToRemove].optId)
  // {
  //   window.alert("You can not delete this option");
  // }
  // else
  // {
    setqOptions(prev => prev.filter((_, index) => index !== indexToRemove));
   //setSelected('');
    if(selectedOption.index==indexToRemove)
    {
      setSelectedOption({
          ...selectedOption,
          value: null
        });
    }
  //}  
}
 const addOption = () => {
     if (myInputRef.current) {
        // setqOptions(prev => [...prev,myInputRef.current.value]);
        // setInput('');
        const newOption = { optId: qoptions.length + 1, optText: myInputRef.current.value };
        setqOptions(prev => [...prev,newOption]);
        setInput('');
     }
    };
const handleChange = (index, newValue) => {
    // setqOptions(prev =>
    //   prev.map((item, i) => (i === index ? newValue : item))
    // );
    setqOptions(prev =>
      prev.map((item, i) => (i === index ? {...item,optText:newValue} : item))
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
  const EditQuizNTF = () => {
     //setTrueFalse(e.target.value)
     const success=Qna?window.alert("You can not edit this question"):editQuestion(Question._id,selectedQzValue,inputValue,qoptions,selectedOption.value,'false')
      //const success=addQuestion(qcount,selectedQzValue,inputValue,[],selected,'true');
      console.log(success);
      if(success)
      {
        setShowToast(true);
         setMsg("Question updated successfully")
         setType("success")
         setTimeout(()=>{
          setShowToast(false)
         },1500)
        
      }

    //console.log(setTrueFalse);
  };
  const EditQuizTF = () => {
     //setTrueFalse(e.target.value);
      const success=Qna?window.alert("You can not edit this question"):editQuestion(Question._id,selectedQzValue,inputValue,[],selected,'true')
      //const success=addQuestion(qcount,selectedQzValue,inputValue,options,selectedOption.value,'false');
      //console.log(success);
      if(success)
      {
        console.log("abc")
        setShowToast(true);
         setMsg("Question updated successfully")
         setType("success")
         setTimeout(()=>{
          setShowToast(false)
         },1500)
        
      }

    //console.log(setTrueFalse);
  };
  return (
     <div className='ms-3'>
     <ErrorMessage showToast={showToast} msg={msg} type={type}/>
    <form>
    <div className="mb-3 my-3">
      <label htmlFor="mySelect">Select Quiz Category:</label>
      <select id="mySelect" value={selectedQzValue} onChange={handleChangeQz}>
        <option value="General Knowledge">General Knowledge</option>
        <option value="History">History</option>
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
        <input className="form-check-input" type="radio" value="true" checked={selected=="true"} onChange={handleTFSelect} name="flexRadioDefault" id="flexRadioDefault2"/>
        <label className="form-check-label" htmlFor="flexRadioDefault2">
            True 
        </label>
        </div>
        <div className="form-check my-4">
        <input className="form-check-input" type="radio" value="false" checked={selected=="false"} onChange={handleTFSelect} name="flexRadioDefault" id="flexRadioDefault2"/>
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
        {qoptions.map((option, index) => (
          <>
          <div className='d-flex my-3'>
            <input className="form-check-input" type="radio" value={option.optText} checked={selectedOption.value== option.optText && index==selectedOption.index} onChange={(e) =>handleSelect(index, option.optText)} style={{marginTop: '10px',marginRight:'5px'}} name="flexRadioDefault" id="flexRadioDefault1"/>
            {/* <label>{textInput.value}</label>  */}
             <input type='text' className='form-control' value={option.optText} style={{width:"50%"}} id='option1' onChange={(e) => handleChange(index, e.target.value)} name='option1' minLength={1} required/>
             {/* <span>{option}</span> */}
             
            <button 
              onClick={() => {handleClose(index)}}
              // onClick={() => {cat.answer_id==qoptions[index].optId?window.alert("You can not delete this option"):handleClose(index)}}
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

      <button disabled={selected.length<1 || inputValue.length<1} type="submit" className="btn btn-primary" onClick={() => {EditQuizTF()}}>Edit Question</button>
      :<button disabled={selectedOption.value==null || inputValue.length<1} type="submit" className="btn btn-primary" onClick={() => {EditQuizNTF()}}>Edit Question</button>
      }
    {/* <div>
        {Qna.map(cat => (
          <li>{cat.answer_id}</li>
        ))}
    </div> */}
    
    </div>
  )
    
      
}

export default EditAdminQuestions
 