// import axios from 'axios'
// import React, { useState } from 'react'
// import { BASE_URL } from '../../utils/constant'
// import { useNavigate ,Link} from 'react-router-dom';

// const SignUp = () => {
//     const navigate = useNavigate()
//   const [formData, setFormData] = useState({
//     first_name: '',
//     last_name: '',
//     email: '',
//     password: '',
//     phno: '',
//     photourl: '',
//     about: '',
//     skills: '',
//     role: ''
//   });

//   const handleSignup = async () => {
//     try {
//       const res = await axios.post(`${BASE_URL}/api/signup`, {
//         fname: formData?.first_name,
//         lname: formData?.last_name,
//         email: formData?.email,
//         password: formData?.password,
//         phno: formData?.phno,
//         about: formData?.about,
//         photourl: formData?.photourl,
//         skills: formData?.skills,
//         role:formData?.role
//       }, { withCredentials: true });

//       console.log("Signup successful", res?.data);
//       navigate('/login')

//     } catch (err) {
//       console.log("Signup error", err);
//     }
//   };

//   return (
//     <div className='flex justify-center my-2'>
//       <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 space-y-4 flex">
//         <label className="label">First Name</label>
//         <input type="text" className="input input-bordered w-full" placeholder="First Name"
//           value={formData.first_name}
//           onChange={(e) => setFormData((prev) => ({ ...prev, first_name: e.target.value }))} />

//         <label className="label">Last Name</label>
//         <input type="text" className="input input-bordered w-full" placeholder="Last Name"
//           value={formData.last_name}
//           onChange={(e) => setFormData((prev) => ({ ...prev, last_name: e.target.value }))} />

//         <label className="label">Email</label>
//         <input type="email" className="input input-bordered w-full" placeholder="Email"
//           value={formData.email}
//           onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} />

//         <label className="label">Password</label>
//         <input type="password" className="input input-bordered w-full" placeholder="Password"
//           value={formData.password}
//           onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))} />

//         <label className="label">Mobile Number</label>
//         <input type="text" className="input input-bordered w-full" placeholder="Mobile Number"
//           value={formData.phno}
//           onChange={(e) => setFormData((prev) => ({ ...prev, phno: e.target.value }))} />

//         <label className="label">Photo URL</label>
//         <input type="text" className="input input-bordered w-full" placeholder="PhotoUrl"
//           value={formData.photourl}
//           onChange={(e) => setFormData((prev) => ({ ...prev, photourl: e.target.value }))} />

//         <label className="label">About Yourself</label>
//         <input type="text" className="input input-bordered w-full" placeholder="About Yourself"
//           value={formData.about}
//           onChange={(e) => setFormData((prev) => ({ ...prev, about: e.target.value }))} />

//         <label className="label">Skills</label>
//         <input type="text" className="input input-bordered w-full" placeholder="Skills"
//           value={formData.skills}
//           onChange={(e) => setFormData((prev) => ({ ...prev, skills: e.target.value }))} />

//            <label className="label">Role</label>
//         <input type="text" className="input input-bordered w-full" placeholder="Role"
//           value={formData.role}
//           onChange={(e) => setFormData((prev) => ({ ...prev, role: e.target.value }))} />

//         <button className="btn btn-primary w-full mt-4" onClick={handleSignup}>
//           Sign Up
//         </button>

//               <p className="mt-4 text-sm">
//         Already have an account?{' '}
//         <Link to="/login" className="text-blue-600 hover:underline">
//           Log in
//         </Link>
//       </p>

//       </fieldset>
//     </div>
//   );
// };

// export default SignUp;



import axios from 'axios'
import React, { useState } from 'react'
import { BASE_URL } from '../../utils/constant'
import { useNavigate, Link } from 'react-router-dom';

const SignUp = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        phno: '',
        photourl: '',
        about: '',
        skills: '',
        role: ''
    });

    const handleSignup = async () => {
        try {
            const res = await axios.post(`${BASE_URL}/api/signup`, {
                fname: formData?.first_name,
                lname: formData?.last_name,
                email: formData?.email,
                password: formData?.password,
                phno: formData?.phno,
                about: formData?.about,
                photourl: formData?.photourl,
                skills: formData?.skills,
                role: formData?.role
            }, { withCredentials: true });

            console.log("Signup successful", res?.data);
            navigate('/login')
        } catch (err) {
            console.log("Signup error", err);
        }
    };

    return (
        <div className='flex justify-center my-2'>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-4xl border p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                        <div>
                            <label className="label">First Name</label>
                            <input 
                                type="text" 
                                className="input input-bordered w-full" 
                                placeholder="First Name"
                                value={formData.first_name}
                                onChange={(e) => setFormData((prev) => ({ ...prev, first_name: e.target.value }))} 
                            />
                        </div>
                        <div>
                            <label className="label">Email</label>
                            <input 
                                type="email" 
                                className="input input-bordered w-full" 
                                placeholder="Email"
                                value={formData.email}
                                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} 
                            />
                        </div>
                        <div>
                            <label className="label">Mobile Number</label>
                            <input 
                                type="text" 
                                className="input input-bordered w-full" 
                                placeholder="Mobile Number"
                                value={formData.phno}
                                onChange={(e) => setFormData((prev) => ({ ...prev, phno: e.target.value }))} 
                            />
                        </div>
                        <div>
                            <label className="label">Role</label>
                            <input 
                                type="text" 
                                className="input input-bordered w-full" 
                                placeholder="Role"
                                value={formData.role}
                                onChange={(e) => setFormData((prev) => ({ ...prev, role: e.target.value }))} 
                            />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="label">Last Name</label>
                            <input 
                                type="text" 
                                className="input input-bordered w-full" 
                                placeholder="Last Name"
                                value={formData.last_name}
                                onChange={(e) => setFormData((prev) => ({ ...prev, last_name: e.target.value }))} 
                            />
                        </div>
                        <div>
                            <label className="label">Password</label>
                            <input 
                                type="password" 
                                className="input input-bordered w-full" 
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))} 
                            />
                        </div>
                        <div>
                            <label className="label">Photo URL</label>
                            <input 
                                type="text" 
                                className="input input-bordered w-full" 
                                placeholder="Photo URL"
                                value={formData.photourl}
                                onChange={(e) => setFormData((prev) => ({ ...prev, photourl: e.target.value }))} 
                            />
                        </div>
                        <div>
                            <label className="label">Skills</label>
                            <input 
                                type="text" 
                                className="input input-bordered w-full" 
                                placeholder="Skills"
                                value={formData.skills}
                                onChange={(e) => setFormData((prev) => ({ ...prev, skills: e.target.value }))} 
                            />
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-4">
                        <label className="label">About Yourself</label>
                        <input 
                            type="text" 
                            className="input input-bordered w-full" 
                            placeholder="About Yourself"
                            value={formData.about}
                            onChange={(e) => setFormData((prev) => ({ ...prev, about: e.target.value }))} 
                        />
                    </div>
                </div>
                
                <button className="btn btn-soft btn-primary " onClick={handleSignup}>SignUp</button>
                <p className="mt-4 text-sm text-center">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-600 hover:underline">
                        Log in
                    </Link>
                </p>
            </fieldset>
        </div>
    );
};

export default SignUp;