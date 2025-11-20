import React, { useState } from "react";
import "../Css/updateform.css";
import ApiServices from "../services/ApiServices";
import { useNavigate, useSearchParams } from "react-router-dom";

let UpdateFrom = ({ setModel, data }) => {

  let [msg, setMsg] = useState(true);
  let [params] = useSearchParams();
  const [uname, setUname] = useState(data[0].name || "");
  const [specialization, setSpecialization] = useState(
    data[0].specialization || ""
  );
  const [experience, setExperience] = useState(data[0].experience || "");
  const [contact, setContact] = useState(data[0].contact ||"");
  const [email, setEmail] = useState(data[0].email ||data[0].room_charges|| "");

  const [isNameValid, setNameValid] = useState(true);
  const [isEmailValid, setEmailValid] = useState(true);
  const [isContactValid, setContactValid] = useState(true);
  let [shift, setShift] = useState(data[0].shift);
  let [room,setRoom]=useState(data[0].room_type||"");
  let [role,setrole]=useState(data[1]);
  let [roomno,setRoomno]=useState(data[0].room_no||"")
  let [roomcharges,setRoomcharges]=useState(data[0].room_charges||"");

  const handleNameChange = (e) => {
    let val = e.target.value;
    setUname(val);

    if (/^[A-Za-z ]*$/.test(val) || val.length === 0) {
      setNameValid(true);
    } else {
      setNameValid(false);
    }
  };

  const handleEmailChange = (e) => {
    let val = e.target.value;
    setEmail(val);

    if (
      (val.endsWith("@gmail.com") || val.endsWith("@gmail.in")) &&
      !val.includes("..") &&
      !val.includes("@@") &&
      val.lastIndexOf("@") === val.indexOf("@")
    ) {
      setEmailValid(true);
    } else if (val.length === 0) {
      setEmailValid(true);
    } else {
      setEmailValid(false);
    }
  };

  // contact validation
  const handleContactChange = (e) => {
    let val = e.target.value;
    setContact(val);

    if (val.length === 10 || val.length === 0) {
      setContactValid(true);
    } else {
      setContactValid(false);
    }
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isNameValid && isEmailValid && isContactValid && data[1]!='room') {
      let updatedDoctor = [
        data[0].uid || data[0].nid,
        uname,
        contact,
        email,
        data[1],
        shift||"",
        specialization || "",
        experience || 0,
      ];

      ApiServices.updateUser(updatedDoctor)
        .then((r) => {
          let redirect = params.get("redirect");
          setMsg(true);
          setModel(false);
          let iframe = window.parent.document.querySelector("iframe");
          //console.log(redirect,iframe)
          if (redirect && iframe) {
            let aid = params.get("id");
            iframe.src = `${redirect}?id=${aid}&redirect=${redirect}`;
          }
          //navigate("/Showdata",{state:{role:"doctor"}})
        })
        .catch((err) => {
          console.log(err);
          setMsg(false);
        });
    }
    else
    {
         let roomdata=[
          room,
          roomno,
          roomcharges,
          data[0].room_id
         ]

         ApiServices.updateRoom(roomdata).then((r)=>{

           if(r.data)
           {
             setMsg(true)  
             setModel(false)
             let redirect = params.get("redirect");
              let iframe = window.parent.document.querySelector("iframe");
          //console.log(redirect,iframe)
          if (redirect && iframe) {
            let aid = params.get("id");
            iframe.src = `${redirect}?id=${aid}&redirect=${redirect}`;
          }
           }
           else
           {
            setMsg(false)
           }

         }).catch((err)=>{
          console.log(err);
          setMsg(false);
         })
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        {/* Header */}
        <div className="modal-header">
          <h2>Edit {role}</h2>
          <button className="close-btn" onClick={() => setModel(false)}>
            &times;
          </button>
        </div>

        {/* Body - wrapped in form */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {!isNameValid && <p className="error">Invalid name</p>}
            {data[1]=='room'?( <select name="room_type" className="form-control" value={room} onChange={(e)=>setRoom(e.target.value)} required>
              <option value="" disabled>Select Room Type</option>
              <option value="ICU">ICU</option>
              <option value="AC">AC</option>
              <option value="General">General</option>
            </select>):( <input
              type="text"
              value={uname}
              placeholder={data[1]+" name"}
              onChange={handleNameChange}
              required
            />)}
           
            

            {data[1] == "doctro" ? (
              <input
                type="text"
                value={specialization}
                placeholder="Specialization"
                onChange={(e) => setSpecialization(e.target.value)}
                required
              />
            ) : (
              ""
            )}

            {data[1] == "doctor" ? (
              <input
                type="number"
                value={experience}
                placeholder="Experience (years)"
                onChange={(e) => setExperience(e.target.value)}
                required
              />
            ) : (
              ""
            )}
              {!isContactValid && (
              <p className="error">Contact must be 10 digits</p>
            )}

            {data[1]=='room'?(<input
              type="text"
              value={roomno}
              placeholder="Enter Room No"
              onChange={(e)=>setRoomno(e.target.value)}
              
            />):(<input
              type="text"
              value={contact}
              placeholder={contact}
              onChange={handleContactChange}
              required
            />)}
            
          
              {!isEmailValid && <p className="error">Invalid email</p>}
              {data[1]=='room'?(<input
              type="number"
              value={roomcharges}
              placeholder="Enter Charges"
              onChange={(e)=>setRoomcharges(e.target.value)}
            
            />):(<input
              type="email"
              value={email}
              placeholder="Enter Charges Email"
              onChange={handleEmailChange}
              required
            />)}
            
            
            {data[1] == "nurse" ? (
            <select
              className="form-control"
              value={shift}
              onChange={(e) => setShift(e.target.value)}
              style={{ marginBottom: "20px", marginTop: "20px" }}
              required
            >
              <option value="Select shift..." disabled>
                Select shift...
              </option>
              <option value="Day">Day</option>
              <option value="Night">Night</option>
            </select>
          ) : (
            ""
          )}
          </div>
          
          {msg ? (
            ""
          ) : (
            <p style={{ width: "100%", textAlign: "center", color: "red" }}>
              {data[1]=='room'?"Room already present":"Email already present....."}
            </p>
          )}
          {/* Footer */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => setModel(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateFrom;
