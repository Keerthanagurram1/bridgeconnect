import axios from 'axios'
import React from 'react'
import { BASE_URL } from '../../utils/constant'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'

const Card = ({photoUrl,first_name,last_name,about,id,onRequestSend,role,phno}) => {
   const location = useLocation();
  const isProfile = location.pathname.includes('profile');
    

    const handleSendingRequest=async(status,id)=>{
        try{
            const res = await axios.post(`${BASE_URL}/api/request/send/${status}/${id}`,{},{withCredentials:true})
            console.log("sending request response",res)
            if(res?.data?.status){
                onRequestSend(id)

            }
        }catch(err){
            console.log(err)
        }

    }
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm min-h-[450px] m-[10px] shadow-lg">
                <figure>
                    <img
                        className='w-[200px] h-[200px] rounded-full object-cover mt-[20px]'
                        src={photoUrl}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {first_name + " " + last_name}
                        <div className="badge badge-secondary">{role}</div>
                    </h2>
                    <p>{about}</p>
                    <p>{phno}</p>
                    
                    {!isProfile && ( <div className="card-actions justify-end">

                        <button className="btn btn-soft btn-error" onClick={()=>handleSendingRequest("ignored",id)}>Ignore</button>

                        <button className="btn btn-soft btn-success" onClick={()=>handleSendingRequest("intrested",id)}>Intrested</button>
                    </div>)}
                   
                </div>
            </div>
        </div>
    )
}

export default Card
