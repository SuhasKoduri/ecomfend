import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Login from './components/Login'
import Reg from './components/Reg'
import { useState } from 'react'
import Ct from './components/Ct'
import Home from './components/Home'
import Logout from './components/Logout'
import Addprod from './components/Addprod'
import "./App.css"
import { useEffect } from 'react'
import Cookies from "js-cookie"
import Edit from './components/Edit'
import Admindb from './components/Admindb'
import Km from './components/Km'
import Getcart from './components/Getcart'
const App = () => {
  let [state,setState]=useState({"token":"","name":"","_id":"","role":""})

  let stateUpd=(data)=>{
    setState({...state,...data})
  }
  useEffect(()=>{
    let x=Cookies.get("lg")
    if(x!=undefined)
    {
      stateUpd(JSON.parse(x))
    }
  },[])
  let obj={state,stateUpd}
  return (
    <div>
      <Ct.Provider value={obj}>
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/reg" element={<Reg/>} />
        <Route path="/" element={<Home/>} />
        <Route path="/logout" element={<Logout/>} />
        <Route path='/addprod' element={<Addprod/>}/>
        <Route path='/edit/:pid' element={<Edit/>}/>
        <Route path='/admindb' element={<Admindb/>}/>
        <Route path='/km/:pid' element={<Km/>}/>
         <Route path='/getcart' element={<Getcart/>}/>
      </Routes>
      </BrowserRouter>
      </Ct.Provider>
    </div>
  )
}

export default App
