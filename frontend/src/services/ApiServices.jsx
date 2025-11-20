import axios from "axios"
import { data } from "react-router-dom";

let url="http://localhost:2000";
class ApiService
{
  

 async savereg (regdata) {
  
    return await axios.post(url+"/savereg", regdata,{headers:{"Content-Type":"multipart/form-data"}});
  }

  login(...data)
  {
    return axios.post(url+"/login",data,{withCredentials: true});
  }

  checkUser()
  {
    return axios.get(url+"/checkUser",{withCredentials:true})
  }

  getData(...role)
  {
    return axios.get(url+"/getData",{params:{aid:role[0],role:role[1]}});
  }

  logoutlogin()
  {
    return axios.get(url+"/logout",{withCredentials:true});
  }

  updateUser(...updatedata)
  {
   //console.log(updatedata)
    return axios.put(url+"/updateUser",updatedata,{withCredentials:true});
  }

  delete(id)
  {
    
    return axios.delete(url+"/delete",{params:{uid:id[0],img:id[1]}});
  }

  addRoom(...data)
  {
    return axios.post(url+"/addRoom",data);
  }

  getRoom(aid)
  {
    return axios.get(url+"/getRoom",{params:{aid:aid}});
  }

  updateRoom(data)
  {
    return axios.post(url+"/updateRoom",data);
  }

  getAllData(aid)
  {
     return axios.get(url+"/getAllData",{params:{aid:aid}}); 
  }

  addPatient(...data)
  {
    return axios.post(url+"/addPatient",data)
  }

  getPatient(aid)
  {
    return axios.get(url+"/getpatient",{params:{aid:aid}});
  }

  deletePatient(e)
  {
    return axios.delete(url+"/deletePatient",{params:{pid:e.pid,rid:e.rid}});
  }

  deleteRoom(roomid)
  {
   // alert(roomid);
   return axios.delete(url+"/deleteRoom",{params:{rid:roomid}})
  }

  updatePatient(...data)
  {
    return axios.put(url+"/updatePatient",data)
  }

  getDocPatient(id)
  {
    return axios.get(url+"/getDocPatient",{params:{id:id}})
  }
}

export default new ApiService();
