import React from "react";
import ReactDom from "react-dom";
import Home from './component/Home.jsx';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./component/About.jsx";
import Registration from "./component/Registration.jsx";
import Loginuser from "./component/Loginuser.jsx";
import Admin from "./component/Admin.jsx";         
import ShowData from "./component/ShowData.jsx";
import AdminHome from "./component/AdminHome.jsx";
import Reception from "./component/Reception.jsx";
import ReceptionHome from "./component/ReceptionHome.jsx";
import RoomForm from "./component/RoomForm.jsx";
import ShowRoom from "./component/ShowRoom.jsx";
import PatientsForm from "./component/PatientsForm.jsx";
import ShowPatient from "./component/ShowPatient.jsx";
import Doctor from "./component/Doctor.jsx";

let App=()=>{
   return<>
   <BrowserRouter>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/registration" element={<Registration role={"admin"}/>}/>
      <Route path="login" element={<Loginuser/>}/>
      <Route path="admin" element={<Admin />}></Route>
      <Route path="adminhome" element={<AdminHome/>}></Route>
      <Route path="/addDoctor" element={<Registration role={"doctor"}/>}></Route>
      <Route path="/showdata" element={<ShowData/>}></Route>
      <Route path="/addReception" element={<Registration role={"reception"}/>}/>
      <Route path="/reception" element={<Reception/>}/>
      <Route path="/receptionhome" element={<ReceptionHome/>}></Route>
      <Route path="/addNurse" element={<Registration role={"nurse"}/>}/>
      <Route path="/addRoom" element={<RoomForm/>}/>
      <Route path="/showRoom" element={<ShowRoom/>}/>
      <Route path="/addPatients" element={<PatientsForm/>}/>
      <Route path="/showpatient" element={<ShowPatient/>}/>
      <Route path="/doctor" element={<Doctor/>}/>
      </Routes>
   </BrowserRouter>
   </>
}

export default App;