import React, { use } from "react";
import ReactDom from "react-dom";
import "../Css/showpatient.css"
import { useEffect } from "react";
import { useState } from "react";
import ApiServices from "../services/ApiServices"
import { Link, useSearchParams } from "react-router-dom";
import UpdatePatient from "./updatePatient";

let ShowPatient=()=>{

    let [data,SetData]=useState([]);
    let [params]=useSearchParams();
    let [search,setSearch]=useState([]);
    let [flag,setFlag]=useState(true);
    let [pid,setPid]=useState({});
    let [update,setUpdate]=useState(true);
    let [pdata,setPdata]=useState("");

    let aid=params.get("id");

    useEffect(()=>{
        ApiServices.getPatient(aid).then((res)=>{ 
          
          setSearch(res.data);
           SetData(res.data);
        }).catch((err)=>{
            console.log(err);
        })
    },[flag,update]);

    let datasearch=(e)=>{
        let patientdata=search.filter((item)=>
          item.patient_name.toLowerCase().includes(e.toLowerCase())
        || item.patient_contact.toLowerCase().includes(e.toLowerCase())
        || item.Status.toLowerCase().includes(e.toLowerCase())
        );
        SetData(patientdata);
    }
  
    let deleteId=(e)=>{
       setPid(e);
       setFlag(!flag);
    }

    let handleDelete=(id)=>{
      ApiServices.deletePatient(id).then((r)=>{
        setFlag(!flag)
        setPid(id);
      }).catch((err)=>{
        console.log(err);
      })
    }

    let updatePatient=(item)=>{
      setUpdate(!update);
      setPdata(item);
    }
    return<>

    {update?(<div className="showpatient">
            <div className="container">
    {/* <!-- Header with Logo --> */}
    <div className="header-container">
      
      <i className="fas fa-user-injured header-logo"></i>
      <h1>Patients</h1>
    </div>

    {/* <!-- Table Actions --> */}
    <nav className="navbar p-0">
     
        <div className="container-fluid">
          <input className="form-control me-2" type="search"  placeholder="Search" onKeyUp={(e)=>datasearch(e.target.value)}  />
        </div>
        
      </nav>

    {/* <!-- Patient Table --> */}
     <br/>
    <div className="table-container">
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age/Gender</th>
              <th>Issue</th>
              <th>Phone</th>
              <th>Admitted</th>
              <th>Discharge</th>
              <th>Room</th>
              <th>Nurse</th>
              <th>Doctor</th>
              <th>Status</th>
              <th>Edit</th>
              <th>Delete</th>
              <th>Bill</th>
            </tr>
          </thead>
          <tbody id="main">
            {data.length==0?null:data.map((item,index)=>(
                <tr key={index}>
                    <td>{item.patient_name}</td>
                    <td>{item.patient_age+" / "+item.patient_gender}</td>
                    <td>{item.patient_issue}</td>
                    <td>{item.patient_contact}</td>
                    <td>{item.admit_date.split("T")[0]}</td>
                    <td>{item.discharge_date?"":"Null "}</td>
                    <td>{item.room_no+"/"+item.room_type}</td>
                    <td>{item.nurse}</td>
                    <td>{item.doctor}</td>
                    <td style={{color:item.Status=='Admit'?"green":"Gray"}}>{item.Status}</td>
                    <td><button className="btn btn-outline-primary btn-sm" onClick={()=>updatePatient(item)}><i className="fas fa-pen me-1"></i></button></td>
                    <td><button className="btn btn-outline-danger btn-sm" onClick={()=>deleteId({pid:item.pid,rid:item.rid})}><i className="fas fa-trash me-1" ></i></button></td>
                    <td>{item.bill?(<button className="btn btn-sm" style={{backgroundColor: "gray", color: "white",display: "inline-flex"}}><i  className='fa-solid fa-dollar-sign me-1 mt-1'></i>Bill</button>):""}</td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>

      </div>
  </div>
      </div>):(<UpdatePatient data={pdata} setUpdate={setUpdate}/>)}
     {flag?null:(<div className="deleteMain">
    <div className="deleteContent">
      <h5>Do you want to Delete</h5>
      <div className="actions">
        <button
          className="btn btn-danger"
           onClick={() => handleDelete(pid)}
        >
          Yes, Delete
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setFlag(!flag)}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>)}
    </>
}

export default ShowPatient;