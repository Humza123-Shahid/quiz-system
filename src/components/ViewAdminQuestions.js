import React,{useContext, useState,useEffect} from 'react'
import questionContext from '../context/quizzes/questionContext'
import { useLocation } from 'react-router-dom';

const ViewAdminQuestions = () => {
  const context=useContext(questionContext);
      const {options,getOptions}=context;
    const location = useLocation();
    const Question=location.state?.question || {};
    const index=location.state?.idx || 0;
    const [filteredOptions, setFilteredOptions] = useState([]);
    console.log(Question)
  //const allOptions=location.state?.option;
//const userOptions = options.filter(options => options.mcqId == Question._id);
useEffect(()=>{
 getOptions();
},[])
useEffect(() => {
    // 2. When users data is updated, filter it
    if (options && options.length > 0) {
      const qoptions = options.filter(option => option.mcqId == Question._id);
      setFilteredOptions(qoptions);
    }
  }, [options]);
  return (
    <div>
      <h1 className="ms-4">User Data</h1>
      <table  className="styled-table ms-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Question</th>
            <th>Category</th>
            <th>TFSpecified</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
            <tr key={Question._id}>
              <td>{index+1}</td>
              <td>{Question.qword}</td>
              <td>{Question.qcat}</td>
              <td>{Question.tfspecified?"true":"false"}</td>
              <td>
              {filteredOptions.map(option=>(
                option.optiontext+" "
              ))}
              
              </td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default ViewAdminQuestions
