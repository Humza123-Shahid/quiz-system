import React, { useState,useEffect } from 'react';

const Dashboard = () => {
  const [uCount,setUCount]=useState(0);
  const [quizCount,setQuizCount]=useState(0);
  useEffect(() => {
          const fetchData = async () => {
          //const result = await getQuizzes(); // Call context function
          //const result = await getQuestionsbyId();
          const response=await fetch("http://localhost:5000/api/auth/getusers",{
            method:'GET',
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('token')
            },
          });
          const json=await response.json()
          setUCount(json.count);
          const response2=await fetch("http://localhost:5000/api/results/fetchquizzesbyresults",{
            method:'GET',
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('token')
            },
          });
          const json2=await response2.json()
          setQuizCount(json2.uniqueQuizCount);
          //setMyData(result);                     // Set state in same file
        };
    
        fetchData();
        }, []); 
  return(
  <div className="container-fluid p-4">
    <h2>Welcome, Admin!</h2>
    <div className="row mt-4">
      <div className="col-md-4 mb-3">
        <div className="card text-white bg-primary">
          <div className="card-body">
            <h5 className="card-title">{uCount}</h5>
            <p className="card-text">Users</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-3">
        <div className="card text-white bg-success">
          <div className="card-body">
            <h5 className="card-title">60</h5>
            <p className="card-text">Categories</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-3">
        <div className="card text-white bg-warning">
          <div className="card-body">
            <h5 className="card-title">{quizCount}</h5>
            <p className="card-text">Quizzes</p>
          </div>
        </div>
      </div>
    </div>
  </div>

)};

export default Dashboard;
