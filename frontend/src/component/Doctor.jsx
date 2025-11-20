import React, { useEffect, useState } from "react";
import ReactDom from "react-dom";
import { useLocation } from "react-router-dom";
import ApiServices from "../services/ApiServices";
import Error from "./Error";
import ShowDocPatient from "./ShowDocPatient";

let Doctor = () => {
  let location = useLocation();

  let [patient,setPatient]=useState([]);
  let [admit,setAdmit]=useState([]);
  let [discharge,setDischarge]=useState([]);
  let [show,setShow]=useState(true);

    let data = location.state?.userdata || [];

  useEffect(()=>{

   ApiServices.getDocPatient(data.did).then((r)=>{
    
    setAdmit(r.data.filter((item)=>
      
        item.Status.includes("Admit")
    ))
    
    setDischarge(r.data.filter((item)=>
      
        item.Status.includes("Discharge")
    ))

    setPatient(r.data);
   }).catch((err)=>{
    console.log(err);
   })
  },[])

  if(data.length==0)
  {
    return <Error/>
  }
  return (
    <>

    {show?(<div className="container-fluid bg-info">
        <div
          className="page-wrapper bg-info"
          style={{ backgroundColor: "white" }}
        >
          <div className="container-fluid">
            <div className="row justify-content-center" >
              <div className="col-md-15 col-lg-8" style={{display:"flex",justifyContent:"center"}}>
                <div className="card admin-card text-center w-50">
                  <div className="card-content">
                    <div className="header-container mb-4">
                      <img
                        src={`http://localhost:2000/public${data.image}`}
                        alt="Doctor"
                        style={{
                          width: "100px",
                          height: "100px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                        }}
                      />

                      <h5 className="text-dark mt-3">DR. {data.name}</h5>
                    </div>
                    <div className="gradient-divider "></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="card-grid mt-5">

              <button className="btn" onClick={()=>setShow(!show)}>
                <div className="feature-card">
                <i className="fas fa-bed"></i>
                <h4>Total Admit</h4>
                <h4>{admit.length}</h4>
              </div>
              </button>
              
              <div className="feature-card">
                <i className="fas fa-bed"></i>
                <h4>Total Discharge</h4>
                <h4>{discharge.length}</h4>
              </div>
              <div className="feature-card">
                <i className="fas fa-chart-line"></i>
                <h4>Total Patient</h4>
                <h4>{patient.length}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
):<ShowDocPatient data={patient} back={setShow}/>}
    </>
  );
};

export default Doctor;
