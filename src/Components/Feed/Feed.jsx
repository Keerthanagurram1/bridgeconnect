import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../../utils/constant'
import Card from '../Card/Card'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from '../../utils/feedSlice'

const Feed = () => {
  const feedinfo = useSelector((store)=>store.feed)
  const dispatch = useDispatch()
  const [feed, setFeed] = useState()
  const getAllUsers = async () => {
    try {
      if (feedinfo && feedinfo.length > 0) return;
      const res = await axios.get(`${BASE_URL}/api/feed`, { withCredentials: true })
      console.log("feed response", res)
      if (res?.data?.status) {
        setFeed(res?.data?.message)
        dispatch(addFeed(res?.data?.message))
      }

    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getAllUsers()
  }, [feed])
  console.log("feed", feed)

   useEffect(() => {
    if (!feed || feed.length === 0) {
      setFeed(feedinfo)
    }
  }, [feedinfo])

  const handleRequestSent=(id)=>{
    setFeed((prev)=>prev.filter((item)=>item?.id !==id))
  }
  return (
    <div>
    


         <div className="bg-[#e0f2ff] text-gray-800 dark:bg-gray-900 dark:text-white py-20 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between">
      {/* Left Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-5xl font-extrabold leading-tight mb-6">
          Connect. Collaborate. Code.
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Welcome to <span className="text-indigo-600 dark:text-indigo-400 font-semibold">BuildBridge</span> — 
          the platform where developers meet, grow their network, and build powerful collaborations.
          Whether you're a front-end wizard, backend architect, or full-stack explorer — this is your home.
        </p>
      </div>

      {/* Right Side Dev Images */}
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <div className="grid grid-cols-2 gap-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2721/2721293.png"
            alt="Coder"
            className="w-28 h-28 object-contain bg-white dark:bg-gray-800 rounded-xl p-3 shadow-lg"
          />
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            alt="Dev Tools"
            className="w-28 h-28 object-contain bg-white dark:bg-gray-800 rounded-xl p-3 shadow-lg"
          />
          <img
            src="https://cdn-icons-png.flaticon.com/512/2103/2103750.png"
            alt="Team Work"
            className="w-28 h-28 object-contain bg-white dark:bg-gray-800 rounded-xl p-3 shadow-lg"
          />
          <img
            src="https://cdn-icons-png.flaticon.com/512/3771/3771408.png"
            alt="Programming"
            className="w-28 h-28 object-contain bg-white dark:bg-gray-800 rounded-xl p-3 shadow-lg"
          />
        </div>
      </div>
    </div>

    <div className='flex gap-1 justify-center flex-wrap'>
      {feed && (
        feed.map((item)=>(
          <Card id={item?.id} photoUrl={item?.photoUrl} first_name={item?.first_name} last_name={item?.last_name} about={item?.about} role={item?.role} phno={item?.phno} onRequestSend={handleRequestSent}/>
        ))
      )}
     </div>
    </div>
  )
}

export default Feed
