import React,{ useEffect} from 'react'
import { useNavigate } from 'react-router-dom';

const User = () => {
  const navigate = useNavigate();
  useEffect(()=>{
    if(localStorage.getItem('token')){
      
    }
    else
    {
      navigate("/login");
    }
    
  },[])
  const handleClickAdm = () => {
    navigate('/admin');
  };
  const handleClickStd = () => {
    navigate('/home');
  };
  return (
    <div>
      <button onClick={handleClickAdm}>Admin</button>
      <button onClick={handleClickStd}>Student</button>
    </div>
  )
}

export default User
