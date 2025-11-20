import React, { useEffect, useState } from "react";
import ReactDom from "react-dom";
import "../Css/roomform.css";
import { useSearchParams } from "react-router-dom";
import ApiServices from "../services/ApiServices";

let RoomForm=()=>{

    let [room,setRoom]=useState("");
    let [params]=useSearchParams();
    let [msg,setMsg]=useState("");
    let aid=params.get("id");
let adddata=(e)=>{
    e.preventDefault();
    let roomid=e.target[1].value;
    let charges=e.target[2].value;
   
    ApiServices.addRoom(room,roomid,charges,aid).then((r)=>{

        if(r.data)
        {
          setRoom("Select Room Type");
          e.target.reset();
           setMsg(true);
        }
        else
        {
          setMsg(false);
        }
    }).catch((err)=>{
        console.log(err);
        setMsg(false);
    });
}
  return<>
    <div className="room">
        <div className="page-wrapper">
    <div className="container doctor-container">
      <div className="form-container">
        <h3 className="mb-3 fw-bold text-center">Add Room</h3>
        <form  method="POST" onSubmit={(e)=>adddata(e)}>
          <div className="mb-2">
            <label>Room Type</label>
            <select name="room_type" value={room} onChange={(e)=>setRoom(e.target.value)} required>
              <option value="Select Room Type">Select Room Type</option>
              <option value="ICU">ICU</option>
              <option value="AC">AC</option>
              <option value="General">General</option>
            </select>
          </div>
          <div className="mb-2">
            <label>Room Id</label>
            <input type="number" id="id" name="id" placeholder="Enter Room Id"/>
          </div>          
          <div className="mb-2">
            <label>Room Charges</label>
            <input type="number" name="room_charges" placeholder="Enter charges" required/>
          </div>
          {msg.length==0?"":(<label for="" style={{color:msg?"green":"red", marginLeft: "80px", marginTop: "20px"}}>{msg?"Room add successfully...":"Room id already present..."}</label>)} 
          <div className="text-center">
            <button type="submit">Add Room</button>
          </div>
          {/* <label for="" style={{color: "red", marginLeft: "80px", marginTop: "20px"}}></label> */}
        </form>
      </div>
    </div>
  </div>
    </div>
    
    </>
}

export default RoomForm