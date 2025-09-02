import React, { useState } from 'react'
import axios from "axios"
import { useDispatch } from 'react-redux';
import { addUser } from '../../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState('')
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const handleLogin = async () => {
    try {
      let res = await axios.post("http://localhost:3001/api/login", {
        email, password

      }, { withCredentials: true })
      console.log("res", res)
      if (res?.data?.status) {
        dispatch(addUser(res?.data))
        navigate('/feed')
      }



    } catch (err) {
      console.log(err)
      setMessage(err.message)
    }
  }


  return (
    <div className='flex justify-center my-10'>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 ">
        {/* <legend className="fieldset-legend">L</legend> */}
        <h1 className='flex justify-center'>Login</h1>

        <label className="label">{email}</label>
        <input type="email" className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="label">{password}</label>
        <input type="password" className="input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <p>{message}</p>

        <button className="btn btn-neutral mt-4" onClick={handleLogin}>Login</button>
 <p className="mt-4 text-sm">
        Don’t have an account?{' '}
        <Link to="/signup" className="text-blue-600 hover:underline">
          Sign up
        </Link>
      </p>
      </fieldset>
    </div>
  )
}

export default Login
