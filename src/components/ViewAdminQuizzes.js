import React from 'react'
import { useLocation } from 'react-router-dom';

const ViewAdminQuizzes = () => {
     const location = useLocation();
    const Quiz=location.state?.quizzes2 || {};
        const index=location.state?.idx || 0;

  return (
    <div>
      <h1 className="ms-4">User Data</h1>
      <table  className="styled-table ms-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Quiz Type</th>
            <th>Class</th>
            <th>Total Questions</th>
            <th>Total Days Left</th>
          </tr>
        </thead>
        <tbody>
            <tr key={Quiz._id}>
              <td>{index+1}</td>
              <td>{Quiz.type}</td>
              <td>{Quiz.user_class}</td>
              <td>{Quiz.totalquestion}</td>
              <td>{Quiz.totaldays}</td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default ViewAdminQuizzes
