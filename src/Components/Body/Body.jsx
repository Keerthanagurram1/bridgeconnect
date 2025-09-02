import React, { useEffect } from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import axios from 'axios'
import { BASE_URL } from '../../utils/constant'
import { useDispatch } from 'react-redux'
import { addUser } from '../../utils/userSlice'

const Body = () => {
  const dispatch = useDispatch()
 
  const getProfile =async()=>{
    try{
    let res = await axios.get(`${BASE_URL}/api/profile`,{withCredentials:true})
    console.log("responseee",res.data)
    dispatch(addUser(res.data))
    }catch(err){
      console.log(err)
    }

  }
  useEffect(()=>{
    getProfile()
  },[])


  return (
    <div>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default Body
