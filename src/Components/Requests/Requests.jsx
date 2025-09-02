import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../../utils/constant'

const Requests = () => {
  const [request, setRequest] = useState([])
  const getRequests = async () => {
    try {
      let res = await axios.get(`${BASE_URL}/api/pendingconnection`, { withCredentials: true })
      console.log("requests", res)
      if (res?.data?.status) {
        setRequest(res?.data?.message)
      }

    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getRequests()
  }, [])

const handleRequest=async(status,id)=>{
  console.log(status,id)
  try{
    let res = await axios.post(`${BASE_URL}/api/request/receive/${status}/${id}`,{},{withCredentials:true})
    console.log("Accepted rquests",res)
    if(res?.data?.status){
      setRequest((prev)=>prev.filter((item)=>item?.requestId !== id))
    }
  }catch(err){
    console.log("accepted req error",err)
  }
}
  return (
    // <div>
    //   <ul className="list bg-base-100 rounded-box shadow-md w-150">
    //     <li className="p-4 pb-2 text-lg opacity-60 tracking-wide">Connection Requests</li>
    //     {request.length > 0 && request.map((item) => {
    //       console.log("item",item)
    //       return (
    //         <React.Fragment  key={item?.id}>


    //           <li className="list-row">
    //             <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
    //             <div>
    //               <div>{`${item?.first_name} ${item?.last_name}`}</div>
    //               <div className="text-xs uppercase font-semibold opacity-60">fgh</div>
    //             </div>
    //             <button className="btn btn-soft btn-accent" onClick={()=>{handleRequest("approved",item?.requestId)}}>Accepted</button>
    //             <button className="btn btn-soft btn-error" onClick={()=>{handleRequest("rejected",item?.requestId)}}>Rejected</button>
    //           </li>
    //         </React.Fragment>
    //       )
    //     })}
    //   </ul>
    // </div>


  <div>
    <ul className="list bg-base-100 rounded-box shadow-md w-150">
     <li className="p-4 pb-2 text-lg opacity-60 tracking-wide text-white">Connection Requests</li>

      {request.length > 0 ? (
        request.map((item) => {
          return (
            <React.Fragment key={item?.id}>
              <li className="list-row flex items-center gap-4 p-2">
                <div>
                  <img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" />
                </div>
                <div className="flex-1">
                  <div>{`${item?.first_name} ${item?.last_name}`}</div>
                  <div className="text-xs uppercase font-semibold opacity-60">fgh</div>
                </div>
                <div className="flex gap-2">
                  <button
                    className="btn btn-soft btn-accent"
                    onClick={() => handleRequest("approved", item?.requestId)}
                  >
                    Accept
                  </button>
                  <button
                    className="btn btn-soft btn-error"
                    onClick={() => handleRequest("rejected", item?.requestId)}
                  >
                    Reject
                  </button>
                </div>
              </li>
            </React.Fragment>
          );
        })
      ) : (
        <li className="p-4 text-sm text-center text-gray-500 flex justify-center">No requests received</li>
      )}
    </ul>
  </div>
);

  
}

export default Requests
