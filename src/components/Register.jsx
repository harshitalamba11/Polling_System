import React from 'react'
import {useState} from 'react'
import {Link} from 'react-router-dom'
import axios from 'axios'
import './Register.css'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const navigate = useNavigate();

  const [username,setusername]=useState('');
  const [password,setpassword]=useState('');
  const [email,setemail]=useState('');
  const [error,seterror]=useState('');
  const handlesubmit=async(e)=>{
    e.preventDefault();
    try{
      const response=await axios.post('http://localhost:5000/api/auth/register',{
        username,
        email,
        password
      })
      alert('Register Successful!');
      console.log(response.data);

      setusername('');
      setpassword('');
      setemail('');
      navigate('/login');
    }
    catch(err){
      seterror(err.response.data.message)
      console.log('Register failed')
    }
  }
  return (
    <div className='container'>
      <form className='register-form'>
        <h2>Register</h2>
        <div className='input-group'>
          <label>Username</label>
          <input type='text' value={username} onChange={(e)=>setusername(e.target.value)} required></input>
        </div>
        <div className='input-group'>
          <label>Email</label>
          <input type='email' value={email} onChange={(e)=>setemail(e.target.value)} required></input>
        </div>
        <div className='input-group'>
          <label>Password</label>
          <input type='password' value={password} onChange={(e)=>setpassword(e.target.value)} required></input>
        </div>
        <button type='submit' onClick={handlesubmit}class='submit-button'>Register</button>
        {error && <p className='error-message'>{error}</p>}
        <p className='login-prompt'>
          Already have an account?<Link to='/Login'>Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Register
