let model = require("../model/regmodel");
let regService = require("../services/regData");
let login = require("../services/login");
let bcrypt = require("bcrypt");
let fs = require("fs");
let path = require("path");
let jwt = require("jsonwebtoken");



exports.regdata = (req, res) => {
    try {
        let { name1, email1, contact1, password1, specialization, experience, role, aid,shift} = req.body;

        let r = new regService();
        let image = path.basename(req.file.path);
        image = "/upload/" + image;

        if(role!="Nurse")
        {
            var pass = bcrypt.hashSync(password1, 8);
        }
        
      
       let file=__dirname.lastIndexOf("src");
       
       file=(__dirname.substring(0,file));
     
      // console.log(name1, email1, contact1, password1, specialization, experience, role, aid,shift);
        r.regData(
            email1.trim(),
            pass,
            name1.trim(),
            contact1.trim(),
            specialization,
            experience,
            image,
            role,
            aid,
            shift
        )
        .then((result) => {
            return res.send("true");
        })
        .catch((err) => {
            let filepath = path.join(file+"\public",image);
            // Try to delete file only if it exists
            fs.unlink(filepath, (unlinkErr) => {
                if (unlinkErr) {
                    console.log("File delete failed:", unlinkErr.message);
                }
                // Always send only ONE response
                return res.status(500).send("false");
            });
          
        });
    } catch (err) {
        console.log("Unexpected error:", err);
        return res.status(500).send("false");
    }
};


exports.login = ((req, res) => {
    let [username, password] = req.body;
    let l = new login();
    l.login(username).then((result) => {
       
        if(result.length==0)
        {
           return res.send([]);
        }
         var flag = bcrypt.compareSync(password, result.user_password)
        
        if (flag) {

        
            let token = jwt.sign({
                name: result.username||result.email,
                pass: result.user_password
            }, process.env.SECRET_KEY, { expiresIn: process.env.TIME });

            res.cookie("xyz", token, {
                maxAge: 24 * 60 * 60 * 1000,
                httpOnly: true,
            });

            res.send(result);
        }
        else {
            
            res.send([]);
        }
    }).catch((err) => {
        console.log(err);
        res.send("false");
    })
})

exports.checkUser=((req,res)=>{
    let token=req.cookies.xyz;
    let data;
    if(typeof(token)=='undefined')
    {

          res.send([]);
    }
    else
    {   
        jwt.verify(token,process.env.SECRET_KEY,(err,result)=>{
        if(err)
        {
            console.log(err);
        }
        else
        {
           
          data=[result.name,result.pass];
               
        }
        let l = new login();
    l.login(data[0]).then((result1)=>{ 
               // console.log(result1)
                res.send(result1)
          }).catch((err)=>{
            console.log(err);
          })
    })

    }
})

exports.getData=((req,res)=>{

      model.getData(req.query.role,req.query.aid).then((data)=>{
        res.send(data);
      }).catch((err)=>{
        console.log(err);
      })
})

exports.logout=((req,res)=>{
res.clearCookie("xyz");
res.send("true");
 })

 exports.updateUser=((req,res)=>{
    
    let [updatedata]=req.body;
   
  
        model.updateUser(...updatedata).then((r)=>{
        res.status(200).send(r);
       }).catch((err)=>{
        res.status(404).send(err);
       });
 });

 exports.delete=((req,res)=>{
     let file=__dirname.lastIndexOf("src");
    file=(__dirname.substring(0,file));
      model.delete(req.query.uid).then((result)=>{
        let filepath = path.join(file+"\public",req.query.img);
            // Try to delete file only if it exists
            fs.unlink(filepath, (unlinkErr) => {
                if (unlinkErr) {
                    console.log("File delete failed:", unlinkErr.message);
                }
                // Always send only ONE response
            });
          res.status(200).send(result);
      }).catch((err)=>{
        console.log(err);
        res.status(404).send(err);
      });
 })

 exports.addRoom=((req,res)=>{
      
      model.addRoom(...req.body).then((r)=>{
        res.status(200).send(true);
      }).catch((err)=>{
        res.status(404).send(false);
      })
 })

 exports.getRoom=((req,res)=>{
    
    model.getRoom(req.query.aid).then((r)=>{
        res.status(200).send(r);
    
    }).catch((err)=>{
        res.status(404).send(err);
    })
 })

 exports.updateRoom=((req,res)=>{
     
       model.updateRoom(...req.body).then((r)=>{
          res.status(200).send(r)
       }).catch((err)=>{
        res.status(404).send(false);
       })
 });

 exports.getAllData=((req,res)=>{

    model.getAllData(req.query.aid).then((r)=>{

       
        res.status(200).send(r);
    }).catch((err)=>{
        res.status(404).send(false);
    })
 })

 exports.addPatient=((req,res)=>{

    let [...data]=req.body;
    
     model.addPatient(...data).then((r)=>{
       res.status(200).send(true);
     }).catch((err)=>{
        res.status(404).send(err);
     })
 })

 exports.getpatient=((req,res)=>{
     
    let aid=req.query.aid;
    
     model.getpatient(aid).then((r)=>{

        res.status(200).send(r);
     }).catch((err)=>{
        res.status(404).send(err);
     })
 })

 exports.deletePatient=(req,res)=>{
 
      model.deletePatient(req.query.pid,req.query.rid).then((r)=>{
        res.status(200).send(true);
      }).catch((err)=>{
        res.status(404).send(err);
      })
 }


 exports.deleteRoom=(req,res)=>{
     model.deleteRoom(req.query.rid).then((r)=>{
        res.status(200).send(true);
     }).catch((err)=>{
        res.status(404).send(false)
     })
     
 }

 exports.updatePatient=(req,res)=>{

    model.updatePatient(req.body).then((r)=>{
        res.status(200).send(true);
    }).catch((err)=>{
        res.status(404).send(false);
    })
 }

 exports.getDocPatient=(req,res)=>{

    model.getDocPatient(req.query.id).then((r)=>{
        res.status(200).send(r);
    }).catch((err)=>{
        res.status(404).send(err);
    })
 }