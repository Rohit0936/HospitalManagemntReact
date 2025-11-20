let conn=require("../config/db.js");

exports.regData=(...data)=>{

 return new Promise((resolve,reject)=>{
    conn.query("call regdata(?,?,?,?,?,?,?,?,?,?)",[...data],(err,result)=>{
        if(err)
        {
          console.log(err);
          reject("false");
        }
        else{
          resolve("true");
        }
    })
  })  
}

exports.login=(data)=>{

  return new Promise((resolve,reject)=>{
      conn.query("call login(?)",[data],(err,result)=>{
        if(err)
        {
          reject(err);
        }
        else
        {
          if(result.length)
          {
            resolve(result[0][0]);
          }
          else
          {
            resolve([]);
          }
          
        }
      })
  })
}

exports.getData=(...data)=>{

  return new Promise((resolve,reject)=>{
       
      conn.query("call getdata(?,?)",[...data],(err,result)=>{
        if(err)
        {
          reject(err);
        }
        else{
      
          resolve(result[0]);
        }
      })
  });
}

exports.updateUser=(...updateUser)=>{

   return new Promise((resolve,reject)=>{

    //console.log(updateUser);
    conn.query("call updatedata(?,?,?,?,?,?,?,?)",[...updateUser],(err,result)=>{
      if(err)
      {
        
        console.log(err);
        reject(err);
      }
      else
      {
        resolve("true");
      }
    })
   })
}

exports.delete=(id)=>{

  return new Promise((resolve,reject)=>{

    conn.query("delete from user where uid=?",[id],(err,result)=>{
      if(err)
      {
        reject(err)
      }
      else
      {
        if(result.affectedRows==0)
        {
          conn.query("delete from nurse where nid=?",[id],(err,result)=>{
            if(err)
            {
              console.log(err);
              reject(err);
            }
            else
            {
              resolve("true");
            }
          })
        }
        resolve("true");
      }
    })
  })
}

exports.addRoom = (...data) => {
  return new Promise((resolve, reject) => {
    conn.query(
      "INSERT INTO room (room_type, room_no, room_charges, aid) VALUES (?, ?, ?, ?)",
      [...data],
      (err, result) => {
        if (err) {
          console.log(err);
          reject(err);
        } else {
          resolve({ success: true, insertId: result.insertId });
        }
      }
    );
  });
};

exports.getRoom=(aid)=>{
  
  return new Promise((resolve,reject)=>{

    conn.query("select *from room where aid=? order by room_no",[aid],(err,result)=>{

      if(err)
      {
        reject(err)
      }
      else
      {
        resolve(result);
      }
    });
  })
}

exports.updateRoom=(...data)=>{

  return new Promise((resolve,reject)=>{

    conn.query("update room set room_type=?,room_no=?,room_charges=? where room_id=?",[...data],(err,result)=>{

      if(err)
      {
        console.log(err);
        reject(err);
      }
      else
      {
        resolve(true);
      }
    })
  })
}

exports.getAllData=(aid)=>{

  let data=new Array();
  return new Promise((resolve,reject)=>{

    conn.query("select *from doctor where aid=?",[aid],(err,doc)=>{
      if(err)
      {
        reject(err);
      }
      else
      {
        data.push(doc);
         conn.query("select *from nurse where aid=?",[aid],(err,nurse)=>{
          if(err)
          {
            reject(err)
          }
          else
          {
            data.push(nurse);
            conn.query("select *from room where aid=? && room_status='true'",[aid],(err,room)=>{

              if(err)
              {
                reject(err);
              }
              else
              {
                data.push(room);
                resolve(data);
              }
            })
          }
         })
      }
    })
  })
}

exports.addPatient=(...data)=>{

  return new Promise((resolve,reject)=>{

    
      conn.query("insert into patientdetail values('0',?,?,?,?,?,?,?,?,?,?,?,CURDATE(),null)",[...data[0]],(err,result)=>{
        if(err)
        {
          console.log(err);
          reject(err);
        }
        else
        {
          //console.log(data[0][5]);
          conn.query("update room set room_status='false' where room_id=?",[data[0][5]],(err,result)=>{
            if(err)
            {
              console.log(err);
              reject(err);
            }
            else
            {
              resolve(true);
            }
          });
        }
      })
  })
}

exports.getpatient=(aid)=>{

    return new Promise((resolve,reject)=>{

        conn.query("select pid,p.aid as 'aid',patient_issue, patient_name,patient_age,patient_gender,admit_date,discharge_date,room_type,p.room_id as 'rid',p.nid as nid,p.did as 'did',room_no,n.name as 'nurse',d.name as 'doctor',Status,patient_contact,bill from patientdetail p inner join room r on r.room_id=p.room_id inner join nurse n on n.nid=p.nid inner join doctor d on d.did=p.Did where p.aid=? order by pid",[aid],(err,result)=>{
          if(err)
          {
            reject(err);
          }
          else
          {
            resolve(result);
          }
        })
    })
}

exports.deletePatient=(pid,rid)=>{

    return new Promise((resolve,reject)=>{

       conn.query("delete from patientdetail where pid=?",[pid],(err,result)=>{
        if(err)
        {
          reject(err);
        }
        else
        {
          conn.query("update room set room_status='true' where room_id=?",[rid],(err,result)=>{
            if(err)
            {
              reject(err);
            }
            else
            {
              resolve(true);
            }
          })
        }
       })
    })
}

exports.deleteRoom=(rid)=>{

  return new Promise((resolve,reject)=>{
    conn.query("delete from room where room_id=?",[rid],(err,result)=>{
      if(err)
      {
        reject(err)
      }
      else
      {
        resolve(true);
      }
    })
  })
}

exports.updatePatient=(data)=>{
    let rid=data.pop();

  return new Promise((resolve,reject)=>{
  
    conn.query("update patientdetail set patient_name=?,patient_age=?,patient_gender=?,patient_contact=?,patient_issue=?,room_id=?,nid=?,did=? where pid=?",[...data],(err,result)=>{
      if(err)
      {
        console.log(err);
        reject(false)
      }
      else
      {
       
          conn.query("call updatepatient(?,?)",[data[5],rid],(err,result)=>{
            if(err)
            {
              reject(false)
            }
            else
            {
              resolve(true);
            }
          })
      }
    })
  })
}

exports.getDocPatient=(id)=>{

  return new Promise((resolve,reject)=>{

    conn.query("select *from patientdetail where did=?",[id],(err,result)=>{
      if(err)
      {
        reject(err);
      }
      else
      {
        resolve(result);
      }
    })
  })
}