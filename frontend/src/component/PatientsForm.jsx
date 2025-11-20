import React, { useEffect, useState } from "react";
import ReactDom from "react-dom";
import "../Css/patient.css"
import { use } from "react";
import ApiServices from "../services/ApiServices";
import { useSearchParams } from "react-router-dom";


let PatientsForm=()=>{

  let [name,setName]=useState("");
  let [contact,setContact]=useState("");
  let [age,setAge]=useState("");
  let [medical,setMedical]=useState("");
  let [contactValid,setContactValid]=useState(true);
  let [nameValid,setNameValid]=useState(true);
  let [data,setData]=useState([]);
  let [params]=useSearchParams();
  let [gender,setGender]=useState("Select gender");
  let [room,setRoom]=useState("Select room");
  let [nurse,setNurse]=useState("Select nurse");
  let [doctor,setDoctor]=useState("Select doctor");
  let [msg,setMsg]=useState("");
  let aid=params.get("id");
  let [load,reload]=useState(false);

  
  let handleNameChange = (val) => {
    val=val.target.value;
    
  if (/^[A-Za-z ]*$/.test(val) || val.length === 0) {
    setNameValid(true);
   
  } else {
    setNameValid(false);
  }
  setName(val);
};

let handleContactChange = (val) => {
  val=val.target.value;
  if (val.length === 10 || val.length === 0) {
    setContactValid(true);
  } else {
    setContactValid(false);
  }
  setContact(val);
};



  useEffect(()=>{

    ApiServices.getAllData(aid).then((r)=>{
     setData(r.data);
     
    }).catch((err)=>{
      console.log(err);
    })
  },[load]);

  let addPatient=(e)=>{

    e.preventDefault();
    if(contactValid && nameValid)
    {
      let pdata=[
        name,
        age,
        gender,
        contact,
        medical,
        room,
        nurse,
        doctor,
        "Admit",
        "false",
        aid
      ]

      ApiServices.addPatient(pdata).then((r)=>{

        if(r.data)
        {
          e.target.reset();
          setGender("Select gender");
          setRoom("Select room");
          setNurse("Select nurse");
          setDoctor("Select doctor");
          setMsg(true);
          reload(!load);
        }
        else
        {
          
          setMsg(false);
        }
      }).catch((err)=>{
        setMsg(false);
      })
    }
    else
    {
      alert("Registraction failed.......");
      
    }
  }

    return<>
    <div className="patient">
      <form action="/add_patient"  method="POST" onSubmit={(e)=>addPatient(e)}>
    <div className="page-wrapper">
      <div className="container ">
        <div className="f">
          <h3 className="text-center fw-bold mb-4">Add Patient</h3>

          <div className="row mb-3">
            <div className="col-md-6">
              <label  className="form-label">Patient Name: </label>&nbsp;&nbsp;<label className="info" id="name" style={{color:"red"}}>{nameValid?"":"Name Invalid"}</label>
              <input type="text" className="form-control" id="setname" name="patientname" placeholder="Enter name" onChange={handleNameChange}  required/>
            </div>
            <div className="col-md-6">
              <label  className="form-label">Patient Age</label>
              <input type="number" className="form-control" id="patient_age" name="patientage" placeholder="Enter Age" onChange={(e)=>setAge(e.target.value)}  required/>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="gender" className="form-label">Gender</label>
              <select
  className="form-select"
  id="gender"
  value={gender}
  onChange={(e) => setGender(e.target.value)}
  required
>
  <option value="Select gender" disabled>Select gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
</select>

            </div>
            <div className="col-md-6">
              <label htmlFor="contact_number" className="form-label">Contact Number:</label>&nbsp;&nbsp;<label className="info" id="con" style={{color:"red"}}>{contactValid?"":"Invaild Contact"}</label>
              <input type="number" className="form-control" id="contact_number" name="contact_number" placeholder="Enter 10-digit contact"  required onChange={handleContactChange}  />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="medical_issue" className="form-label">Medical Issue</label>
            <textarea className="form-control" id="medical_issue" name="medical_issue" onChange={(e)=>setMedical(e.target.value)}  required></textarea>
          </div>

          

          <div className="row mb-3">
            <div className="col-md-4">
              <label htmlFor="room_id" className="form-label">Room:</label>
            
        <select className="form-select" id="room_id" value={room} name="room" onChange={(e)=>setRoom(e.target.value)} required>
              <option value="Select room"  disabled> Select room</option>
               {data.length==0?"":data[2].map((item)=>(
                <option key={item.room_id} value={item.room_id}>{item.room_no}&nbsp;&nbsp;&nbsp;{item.room_type}</option>
               ))}         
                
              </select>
            </div>
            <div className="col-md-4">
              <label htmlFor="nurse_id" className="form-label">Nurse</label>
              <select className="form-select" id="nurse_id" name="nurse" value={nurse} onChange={(e)=>setNurse(e.target.value)}  required>
                <option value="Select nurse"  disabled>Select nurse</option>
               {data.length==0?"":data[1].map((item)=>(
                <option key={item.nid} value={item.nid}>{item.name}</option>
               ))}  
                
              </select>
            </div>
            <div className="col-md-4">
              <label htmlFor="doctor_id" className="form-label">Doctor</label>
              <select className="form-select" id="doctor_id" name="doctor" value={doctor} onChange={(e)=>setDoctor(e.target.value)} required>
                <option value="Select doctor" disabled>Select doctor</option>
              
               {data.length==0?"":data[0].map((item)=>(
                <option key={item.did} value={item.did}>{item.name}</option>
               ))}  
                
              </select>
            </div>
          </div>


          <div className="text-center mt-4">
            <button type="submit" className="btn btn-primary btn-lg">Add Patient</button>
          </div>
          {msg.length==0?"":(<label htmlFor="" style={{color:msg?"green":"red", width:"100%",textAlign:"center",marginTop:"10px"}}>{msg?"Patient add successfully...":"Contact invalid..."}</label>)}
        </div>
      </div>
    </div>
  </form>

    </div>
      </>
}

export default PatientsForm