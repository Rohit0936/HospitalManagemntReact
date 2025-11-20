import React, { useState, useEffect } from "react";

import ApiServices from "../services/ApiServices";


const UpdatePatient = (props) => {
  const [patient, setPatient] = useState({
    name: props.data.patient_name,
    age: props.data.patient_age,
    gender: props.data.patient_gender,
    contact: props.data.patient_contact,
    medical_issue: props.data.patient_issue,
    room:props.data.rid+" "+props.data.room_type,
    nurse:props.data.nid+" "+props.data.nurse,
    doctor: props.data.did+" "+props.data.doctor,
  });

  const [rooms, setRooms] = useState([]);
  const [nurses, setNurses] = useState([]);
  const [doctors, setDoctors] = useState([]);
  let [msg,setMsg]=useState(true);
 
    useEffect(()=>{

     ApiServices.getAllData(props.data.aid).then((r)=>{
        setDoctors(r.data[0]);
        setNurses(r.data[1]);
        setRooms(r.data[2]);
     })
   },[])
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient((prev) => ({ ...prev, [name]: value }));
   
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   
    ApiServices.updatePatient(patient.name,patient.age,patient.gender,patient.contact,patient.medical_issue,patient.room.split(" ")[0],patient.nurse.split(" ")[0],patient.doctor.split(" ")[0],props.data.pid,props.data.rid)
      .then((r) =>{
       if(r.data)
       {
        
         props.setUpdate(true);
       }
       else
       {
        setMsg(!msg);
       }
      })
      .catch((err) => 
        setMsg(!msg)
      );
  };

  return (
    <div className="updatepatient container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10 col-sm-12">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center fw-bold mb-4">Update Patient</h3>

              <form onSubmit={handleSubmit}>
                {/* Name + Age */}
                <div className="row mb-3">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label className="form-label">Patient Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Enter name"
                      value={patient.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Patient Age</label>
                    <input
                      type="number"
                      className="form-control"
                      name="age"
                      placeholder="Enter age"
                      value={patient.age}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Gender + Contact */}
                <div className="row mb-3">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label className="form-label">Gender</label>
                    <select
                      className="form-select"
                      name="gender"
                      value=""
                      onChange={handleChange}
                      
                    >
                      <option value="">{patient.gender}</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Contact Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="contact"
                      placeholder="Enter 10-digit contact"
                      value={patient.contact}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Medical Issue */}
                <div className="mb-3">
                  <label className="form-label">Medical Issue</label>
                  <textarea
                    className="form-control"
                    name="medical_issue"
                    placeholder="Describe issue"
                    rows="3"
                    value={patient.medical_issue}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                {/* Room, Nurse, Doctor */}
                <div className="row mb-3">
                  <div className="col-md-4 mb-3 mb-md-0">
                    <label className="form-label">Room</label>
                    <select
                      className="form-select"
                      name="room"
                      value=""
                      onChange={handleChange}
                   
                    >
                      <option value="">{patient.room.split(" ")[1]?patient.room.split(" ")[1]:patient.room}</option>
                      {rooms.map((r) => (
                        <option key={r.room_id} value={r.room_id+" "+r.room_type}>
                          {r.room_no} - {r.room_type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4 mb-3 mb-md-0">
                    <label className="form-label">Nurse</label>
                    <select
                      className="form-select"
                      name="nurse"
                      value=""
                      onChange={handleChange}
                    
                    >
                      <option value="">{patient.nurse.split(" ")[1]?patient.nurse.split(" ")[1]:patient.nurse}</option>
                      {nurses.map((n) => (
                        <option key={n.nid} value={n.nid+" "+n.name}>
                          {n.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Doctor</label>
                    <select
                      className="form-select"
                      name="doctor"
                      value=""
                      onChange={handleChange}
                      
                    >
                      <option value="">{patient.doctor.split(" ")[1]?patient.doctor.split(" ")[1]:patient.doctor}</option>
                      {doctors.map((d) => (
                        <option key={d.did} value={d.did+" "+d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit */}
                <div className="text-center mt-4 w-20 d-flex justify-content-around">
                  <button type="submit" className="btn btn-primary px-4">
                    Update
                  </button>
                  <button className="btn btn-secondary px-4" onClick={()=>props.setUpdate(true)}>Cancle</button>
                </div>
                <label htmlFor="" style={{width:"100%",textAlign:"center",color:"red"}}><h5>{msg?null:"Somethig went wrong..."}</h5></label>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdatePatient;
