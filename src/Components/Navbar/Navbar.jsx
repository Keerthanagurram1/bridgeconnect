import axios from 'axios'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { BASE_URL } from '../../utils/constant'
import { removeUser } from '../../utils/userSlice'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate();
    const user = useSelector((store)=>store.user)
  console.log("userr",user)
    const handleLogout=async()=>{
      try{
        const res = await axios.post(`${BASE_URL}/api/logout`,{},{withCredentials:true})
        dispatch(removeUser())
        navigate('/login')
        

      }catch(err){
        console.log(err)
      }
    }
  return (
    <>
    <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">BuildBridge</a>
  </div>
  <div className="flex gap-2 text-center">
    {user &&  <span>WELCOME, {`${user?.first_name} ${user?.last_name}`}</span> }
   
    {/* <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" /> */}
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        {user && <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src={user?.photoUrl || "https://img.daisyui.com/images/profile/demo/1@94.webp"}/>
        </div>}
        
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <Link to='/profile' className="justify-between">
            Profile
            <span className="badge">New</span>
          </Link>
        </li>
        <li><Link to='/connections'><span>connections</span></Link></li>
         <li><Link to='/requests'><span>Requests</span></Link></li>
         <li><Link to='/feed'><span>Feed</span></Link></li>
        <li><span onClick={handleLogout}>Logout</span></li>
      </ul>
    </div>
  </div>
</div>
</>
  )
}

export default Navbar
