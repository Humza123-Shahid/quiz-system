import React,{useState,useContext, useEffect} from 'react'
import '../styles/StyledTable.css';
import quizContext from '../context/quizzes/quizContext'
import { useNavigate,useLocation} from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';

const AdminQuizzes = () => {
   const context=useContext(quizContext);
  const {quizzes2,deleteQuiz,getQuizzesbyId}=context;
  const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const handleClick = () => {
        navigate('addquiz')

  };
  
  // let data = [
  //     { _id: '686504085310efb850aea433', quiztype: 'Sports', totalQuestions: 10 ,totaldays:1},
  //     { _id: '686504085310efb850aea434', quiztype: 'History', totalQuestions: 10,totaldays:2 },
  //     { _id: '686504085310efb850aea432', quiztype: 'Science', totalQuestions: 10,totaldays:3 },
  //   ];
  
    //const [quizzes, setQuizzes] = useState(data);
    //const filtered = quizzes.filter(Boolean);
   // const filtered = quizzes.filter(user => user !== undefined);
    const filteredData = quizzes2.filter(item =>
        item.type?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      const handleView = (id,index) => {
    const dataitem=quizzes2.find(da => da._id ==id)
    navigate('getquiz', { state: { quizzes2:dataitem,idx:index} });
     
  };
  const handleEdit = (id) => {
    //alert(`Edit user with ID ${id}`);
    const dataitem=quizzes2.find(da => da._id ==id)
    navigate('editquiz', { state: { quizzes2:dataitem} });

  };
  const handleDelete = (id) => {
     const confirmed = window.confirm("Are you sure you want to delete this?");
  if (confirmed) {
    deleteQuiz(id);
    // Call your delete API or function here
    //console.log("Deleted item with ID:", id);
   //setQuizzes(prev => prev.filter(q => q._id !== id));
  }
  };
  useEffect(() => {
          const fetchData = async () => {
          //const result = await getQuizzes(); // Call context function
          const result = await getQuizzesbyId();
          //setMyData(result);                     // Set state in same file
        };
    
        fetchData();
        }, []); 
  return(
    <div>
          <button className="btn btn-primary mt-3 ms-4" onClick={handleClick}>Add Quiz</button>
          <div className="container d-flex justify-content-between">
            <h1 className="ms-2">User Data</h1>
            <div className="me-1" style={{display: 'flex',
          alignItems: 'center',
          border: '1px solid #ccc',
          borderRadius: '20px',
          padding: '0px 15px'}}>
            <input
              type="text"
              placeholder="Search..."
              className="me-2 mt-1"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{border: 'none',
          outline: 'none',
          flexGrow: '1',
          padding: '5px',
          fontSize: '16px'}}
            />
            <FaSearch style={{color: '#888',marginLeft: '0px',cursor:'pointer'}}/>
            </div>
          </div>
          <table  className="styled-table ms-4">
            <thead>
              <tr>
                <th>ID</th>
                <th>Quiz Type</th>
                <th>Class</th>
                <th>Total Questions</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row,index) => (
                <tr key={row._id}>
                  <td>{index+1}</td>
                  <td>{row.type}</td>
                  <td>{row.user_class}</td>
                  <td>{row.totalquestion}</td>
                  <td style={{width:"30%"}}>
                    <button style={{ marginRight: "8px", color: "white",backgroundColor:"blue"}} onClick={()=>
                      handleView(row._id,index)}>
                    View
                  </button>
                  <button onClick={() => handleEdit(row._id)} style={{ marginRight: "8px",color:"white",backgroundColor:"green" }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(row._id)} style={{ color:"white",backgroundColor:"red" }}>
                    Delete
                  </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
  );
}

export default AdminQuizzes
