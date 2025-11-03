import React,{ useState, useEffect}  from 'react'
import { Link} from 'react-router-dom';
import Imagesrc from '../images/qcategory.avif';

const Quizzes = (props) => {
    const [availableCategories, setAvailableCategories] = useState([]);
    const {mydata}=props||[];
    useEffect(() => {
          
        const now = new Date();
        const filtered = mydata.filter(cat => {
            const createdAt = new Date(cat.date);
            console.log(cat.totaldays)
            const expiry = new Date(createdAt.getTime() + cat.totaldays * 24 * 60 * 60 * 1000);
            return now < expiry;
        });
        setAvailableCategories(filtered);
            
           //getQuizzes();
          // console.log(quizzes);
        }, [mydata]); //
  return (
     <div className='row my-3'>
        {availableCategories.length===0 && 'No quiz available'}
        {availableCategories.map((quiz)=>{ 
        return(
        
        <div className='col-md-3'>
        <div className="card my-3">
          <img src={Imagesrc} className="card-img-top" alt="..."/>

          <div class="card-header">
            {quiz.type}
          </div>
          
        <div className="card-body">
          
            {/* <h5 className="card-title"></h5> */}
          
            {/* <a href="/questions" className="btn btn-primary">Start Quiz</a> */}
            <Link to="/questions" className="btn btn-sm btn-primary" state={{ quiztype:quiz.type,totalQuestion: quiz.totalquestion,quizid:quiz._id}}>Start Quiz</Link>
        </div>
        
        </div>
        </div>
         
         );
        })} 
        </div>
  )
}

export default Quizzes
