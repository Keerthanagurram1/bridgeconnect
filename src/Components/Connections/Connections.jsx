import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../../utils/constant'
import people from '../../assets/people.jpg.png'
import Requests from '../Requests/Requests'
import { Link, useNavigate } from 'react-router-dom'
import chat from '../../assets/chat.png'

const Connections = () => {
    const [connection, setConnection] = useState([])
    const navigate= useNavigate();

    const getConnections = async () => {
        try {
            let res = await axios.get(`${BASE_URL}/api/userConnection`, {
                withCredentials: true
            })
            console.log("connection response", res)
            setConnection(res?.data)


        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        getConnections()
    }, [])
    console.log(connection)
    return (
        <>


        <div className='flex justify-center'>
            <ul className="list bg-base-100 rounded-box shadow-md w-[600px] p-2">
                <li className="p-4 pb-6 text-lg text-white opacity-100 tracking-wide font-semibold flex justify-center">
                    MyConnections
                </li>
                {connection && connection.length > 0 ? (
                    connection.map((item) => {
                        const { id, first_name, last_name, about, photoUrl } = item;
                        return (
                            <li
                                key={id || `${first_name}-${last_name}`}
                                className="list-row flex items-center gap-3 p-2 rounded"
                            >
                                <img
                                    className="w-10 h-10 rounded-full object-cover"
                                    src={photoUrl || "https://img.daisyui.com/images/profile/demo/1@94.webp"}
                                    alt={`${first_name} ${last_name}`}
                                />
                                <div className="flex-1">
                                    <div className="font-medium">{`${first_name} ${last_name}`}</div>
                                    <div className="text-xs uppercase font-semibold opacity-60">{about}</div>
                                </div>
                                <button className="btn btn-square btn-ghost" title="Send Message" onClick={()=>{navigate(`/chat/${id}`)}}>
                                    <img src={chat} alt='chat'/>
                                </button>
                                {/* <button className="btn btn-square btn-ghost" title="Favorite">
                                    <svg
                                        className="w-5 h-5"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                                    </svg>
                                </button> */}
                            </li>
                        );
                    })
                ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6">
                        <img
                            src={people}
                            alt="No Connections"
                            className="w-48 h-48 object-contain mb-4 opacity-70"
                        />
                        <Link to='/feed'>
                        <p className="text-blue-400 text-lg italic underline">
                            "No connections yet — start exploring and make your first one!"
                        </p>
                        </Link>
                    </div>
                )}
            </ul>
        </div>
        </>
    );


}

export default Connections
