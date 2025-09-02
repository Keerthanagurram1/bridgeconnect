import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Route,Routes} from "react-router-dom"
import Body from './Components/Body/Body';
import Login from './Components/Login/Login';
import Profile from './Components/Profile/Profile';
import{Provider} from 'react-redux';
import appStore from './utils/appStore';
import Feed from './Components/Feed/Feed';
import Connections from './Components/Connections/Connections';
import Requests from './Components/Requests/Requests';
import SignUp from './Components/Signup/SIgnUp';
import Chat from './Components/Chat/Chat';



function App() {
 return (
    <>
    <Provider store={appStore} >
    <BrowserRouter basename ='/'>
    <Routes>
      <Route path='/' element={<Body/>}>
        <Route path='/login' element={<Login/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/feed' element={<Feed/>}/>
        <Route path='/connections' element={<Connections/>}/>
        <Route path='/requests' element={<Requests/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/chat/:id' element={<Chat/>}/>
        
      </Route>
    </Routes>
    
    </BrowserRouter>
    </Provider>
   
      </>
  )
}

export default App
