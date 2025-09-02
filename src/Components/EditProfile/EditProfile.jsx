// import React, { useState,useEffect } from 'react'
// import Card from '../Card/Card'
// import { useSelector } from 'react-redux'
// import axios from 'axios';
// import {BASE_URL} from '../../utils/constant'

// const EditProfile = () => {
//     const user = useSelector((store)=>store.user)
// console.log("profile userrr",user)
    
//     const [formData, setFormData] = useState({
//         id:'',
//         first_name: '',
//         last_name: '',
//         phno: '',
//         photourl: '',
//         about: '',
//         skills: '',
//         role:''
//     })

//     useEffect(() => {
//         if (user) {
//             setFormData({
//                 id:user?.id || '',
//                 first_name: user?.first_name || '',
//                 last_name: user?.last_name || '',
//                 phno: user?.phone_number || '',
//                 photourl: user?.photoUrl || '',
//                 about: user?.about || '',
//                 skills: user?.skills || '',
//                 role:user?.role || ''
//             })
//         }
//     }, [user])

//     const handleEdit =async()=>{
//        try{
//         let res = await axios.put(`${BASE_URL}/api/user`,{
//             id:formData?.id,
//             fname:formData?.first_name,
//             lname:formData?.last_name,
//             phno:formData?.phno,
//             photourl:formData?.photourl,
//             about:formData?.about,
//             skills:formData?.skills,
//             role:formData?.role
//         },{withCredentials:true})

//         if(res){
//             console.log("edit user response",res)
//         }

//        }catch(err){
//         console.log(err)
//        }
       
//     } 
//     console.log("user",user)
//     return (
//         <div className='flex'>
//             <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 ">
//                 {/* <legend className="fieldset-legend">L</legend> */}
//                 <h1 className='flex justify-center'>Edit Profile</h1>

//                 <label className="label">First Name</label>
//                 <input type="email" className="input" placeholder="First Name" value={formData?.first_name} onChange={(e) => setFormData((prev)=>({...prev,first_name:e.target.value}))} />

//                 <label className="label">Last Name</label>
//                 <input type="text" className="input" placeholder="Last Name" value={formData?.last_name} onChange={(e) => setFormData((prev)=>({...prev,last_name:e.target.value}))} />

//                 <label className="label">Phone Number</label>
//                 <input type="text" className="input" placeholder="Phone Number" value={formData?.phno} onChange={(e) => setFormData((prev)=>({...prev,phno:e.target.value}))} />

//                 <label className="label">Photo_Url</label>
//                 <input type="text" className="input" placeholder="Photo Url" value={formData?.photourl} onChange={(e) => setFormData((prev)=>({...prev,photourl:e.target.value}))} />


//                 <label className="label">About</label>
//                 <input type="text" className="input" placeholder="About" value={formData?.about} onChange={(e) => setFormData((prev)=>({...prev,about:e.target.value}))} />


//                 <label className="label">Skills</label>
//                 <input type="text" className="input" placeholder="SKills" value={formData?.skills} onChange={(e) => setFormData((prev)=>({...prev,skills:e.target.value}))} />

//                  <label className="label">Role</label>
//                 <input type="text" className="input" placeholder="role" value={formData?.role} onChange={(e) => setFormData((prev)=>({...prev,role:e.target.value}))} />

           

//                 <button className="btn btn-neutral mt-4" onClick={handleEdit}>Save</button>
//             </fieldset>
//             <Card first_name={user?.first_name} last_name={user?.last_name} about={user?.about} photoUrl={user?.photoUrl} role={user?.role}/>
//         </div>
//     )
// }

// export default EditProfile


import React, { useState, useEffect } from 'react'
import Card from '../Card/Card'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { BASE_URL } from '../../utils/constant'

const EditProfile = () => {
  const user = useSelector((store) => store.user)
  console.log("profile userrr", user)

  const [formData, setFormData] = useState({
    id: '',
    first_name: '',
    last_name: '',
    phno: '',
    photourl: '',
    about: '',
    skills: '',
    role: ''
  })

  useEffect(() => {
    if (user) {
      setFormData({
        id: user?.id || '',
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        phno: user?.phone_number || '',
        photourl: user?.photoUrl || '',
        about: user?.about || '',
        skills: user?.skills || '',
        role: user?.role || ''
      })
    }
  }, [user])

  const handleEdit = async () => {
    try {
      const res = await axios.put(`${BASE_URL}/api/user`, {
        id: formData?.id,
        fname: formData?.first_name,
        lname: formData?.last_name,
        phno: formData?.phno,
        photourl: formData?.photourl,
        about: formData?.about,
        skills: formData?.skills,
        role: formData?.role
      }, { withCredentials: true })

      if (res) {
        console.log("edit user response", res)
      }
    } catch (err) {
      console.log(err)
    }
  }

  if (!user) {
    return <div className="p-4 text-gray-500">Loading user data...</div>
  }

  return (
    <div className='flex gap-1 justify-center p-1'>
      {/* Form */}
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-xl border p-6 shadow-md">
        <h1 className='text-2xl font-semibold mb-4 text-center'>Edit Profile</h1>

        {/* Row 1: First Name & Last Name */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="label">First Name</label>
            <input
              type="text"
              className="input w-full"
              placeholder="First Name"
              value={formData.first_name}
              onChange={(e) => setFormData(prev => ({ ...prev, first_name: e.target.value }))}
            />
          </div>

          <div className="flex-1">
            <label className="label">Last Name</label>
            <input
              type="text"
              className="input w-full"
              placeholder="Last Name"
              value={formData.last_name}
              onChange={(e) => setFormData(prev => ({ ...prev, last_name: e.target.value }))}
            />
          </div>
        </div>

        {/* Row 2: Phone & Role */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="label">Phone Number</label>
            <input
              type="number"
              className="input w-full"
              placeholder="Phone Number"
              value={formData.phno}
              onChange={(e) => setFormData(prev => ({ ...prev, phno: e.target.value }))}
            />
          </div>

          <div className="flex-1">
            <label className="label">Role</label>
            <input
              type="text"
              className="input w-full"
              placeholder="Role"
              value={formData.role}
              onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
            />
          </div>
        </div>

        {/* Row 3: Photo URL & Skills */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="label">Photo URL</label>
            <input
              type="text"
              className="input w-full"
              placeholder="Photo URL"
              value={formData.photourl}
              onChange={(e) => setFormData(prev => ({ ...prev, photourl: e.target.value }))}
            />
          </div>

          <div className="flex-1">
            <label className="label">Skills</label>
            <input
              type="text"
              className="input w-full"
              placeholder="Skills"
              value={formData.skills}
              onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value }))}
            />
          </div>
        </div>

        {/* Row 4: About (Full width) */}
        <div className="mb-4">
          <label className="label">About</label>
          <input
            type="text"
            className="input w-full"
            placeholder="About"
            value={formData.about}
            onChange={(e) => setFormData(prev => ({ ...prev, about: e.target.value }))}
          />
        </div>

        <button className="btn btn-neutral w-full" onClick={handleEdit}>
          Save
        </button>
      </fieldset>

      {/* Preview Card */}
      <div>
      <Card
        first_name={user?.first_name}
        last_name={user?.last_name}
        about={user?.about}
        photoUrl={user?.photoUrl}
        role={user?.role}
      />
      </div>
    </div>
  )
}

export default EditProfile
