import React, { use } from "react";
import ReactDom from "react-dom";
import "../Css/showpatient.css"
import { useEffect } from "react";
import { useState } from "react";
import ApiServices from "../services/ApiServices"
import { Link, useSearchParams } from "react-router-dom";
import UpdatePatient from "./updatePatient";

let ShowDocPatient=(props)=>{
  
  
  let [patinet,setPatient]=useState(props.data);
  console.log(patinet);
    return<>
    <div className="showpatient">
            <div className="container">
    {/* <!-- Header with Logo --> */}
    <div className="header-container">
      
      <i className="fas fa-user-injured header-logo"></i>
      <div className="" style={{display:"inline-flex", justifyContent:"space-between", width:"100%"}}><h1>Patients</h1><button className="btn btn-success" onClick={()=>props.back(true)}>Back</button></div>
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
              <th>Add medicine</th>
              <th>Check</th>
            </tr>
          </thead>
           <tbody id="main">
            {patinet.length==0?null:patinet.map((item,index)=>(
                <tr key={index}>
                    <td>{item.patient_name}</td>
                    <td>{item.patient_age+" / "+item.patient_gender}</td>
                    <td>{item.patient_issue}</td>
                </tr>
            ))}
          </tbody> 
        </table>
      </div>

      </div>
  </div>
      </div>
     
    </>
}

export default ShowDocPatient;