import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import ReactDom from "react-dom";
import ApiServices from "../services/ApiServices";
import { useSearchParams } from "react-router-dom";
import "../Css/showroom.css"
import UpdateFrom from "./UpdateFrom";
import { use } from "react";

let ShowRoom = () => {
  let [count, setCount] = useState(0);
  let [data, setData] = useState([]);
  let [flag, setFlag] = useState(true);
  let [params] = useSearchParams();
  let [search,setSearch]=useState([]);
  let [model,setModel]=useState(false);
  let [updateValue,setUpdateValue]=useState("");
  let [rid,setRid]=useState(true);
  
   let updateItem=(item)=>{
    setUpdateValue(item);
    setModel(!model);
  }

  let aid = params.get("id");
  useEffect(() => {
    setTimeout(() => {
      ApiServices.getRoom(aid)
        .then((r) => {
         
          setData(r.data);
          setSearch(r.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }, 1000);
  }, [flag]);

 

 let searchRoom=(e)=>{
    
    let temp=search.filter((item)=>
        item.room_no.toString().toLowerCase().includes(e.toLowerCase())||
        item.room_type.toLowerCase().includes(e.toLowerCase())
    )
   if(temp.length==0)
   {
        setData([]);
   }
   else
   {
    setData(temp);
   }
    setCount(count+1);
 }

 let roomid=(e)=>{
  
     setFlag(!flag);
      setRid(e);
 }

 let handleDelete=()=>{
     
    ApiServices.deleteRoom(rid).then((r)=>{
      setFlag(!flag);
    }).catch((err)=>{
      console.log(err);
    })
 }

  if (data.length == 0 && count == 0) {
    return (
      <>
        {flag ? (
          <h1
            style={{
              width: "100%",
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            Loding......
          </h1>
        ) : (
          <h1
            style={{
              width: "100%",
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            Room not avaiable
          </h1>
        )}
      </>
    );
  }
  return (
    <>
      <div className="showroom">
        <div className="page-wrapper">
          <div className="container py-4">
            {/* <!-- Search Box --> */}
            <nav className="navbar navbar-light  mb-3" id="navbar">
              <form className="w-100">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Search"
                  onKeyUp={(e)=>searchRoom(e.target.value)}
                />
              </form>
            </nav>

            {/* <!-- Room Cards --> */}
            <div className="row g-4" id="maindiv">

  {data.length==0?(<h1
            style={{
              width: "100%",
              height: "50vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            Room Not found......
          </h1>):data.map((item) => (
    <div className="col-12 col-sm-6 col-lg-4" key={item.room_id}>
      <div className="card h-100 text-center shadow">
        <div className="card-body d-flex flex-column align-items-center">
          <div className="room-icon mb-3">
            <i className="fas fa-bed"></i>
          </div>

          {item.room_type === "General"? (<h5 className="fw-bold">Bed no: {item.room_no}</h5>):(<h5 className="fw-bold">Room no: {item.room_no}</h5>
)}
          
          <p className="text-muted">
            <i className="fas fa-hospital text-danger me-1"></i>{item.room_type}
          </p>
          <p>
            <i className="fas fa-money-bill text-success me-1"></i>₹{item.room_charges}/day
          </p>
         
          {item.room_status!="false"? (
            <p><strong>Status:</strong> <span style={{ color: "green" }}>Available</span></p>
          ) : (
            <p><strong>Status:</strong> <span style={{ color: "red" }}>Not Available</span></p>
          )}
        </div>

        <div className="card-footer bg-white d-flex justify-content-center gap-2">
          <button className="btn btn-outline-primary btn-sm" onClick={()=>updateItem(item)}>
            <i className="fas fa-pen me-1"></i>Edit
          </button>
          {item.room_status=="false"?"":(<button  className="btn btn-outline-danger btn-sm" onClick={()=>roomid(item.room_id)}>
            <i className="fas fa-trash me-1"></i>Delete
          </button>)}
          
        </div>
      </div>
    </div>
  ))}
</div>

          </div>
        </div>
      </div>

    {flag?null:(<div className="deleteMain">
    <div className="deleteContent">
      <h5>Do you want to Delete</h5>
      <div className="actions">
        <button
          className="btn btn-danger"
           onClick={() => handleDelete(rid)}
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
      {model?(<UpdateFrom setModel={setModel} data={[updateValue,'room']}/>):""}
    </>
  );
};

export default ShowRoom;
