import React, { useEffect, useState } from 'react'

function AddSubject() {
    const [subjectName,setsubjectName]=useState("");
    const [subjects,setsubject]=useState([]);

    const loadSubject=()=>{
        fetch("http://localhost:5000/subject")
            .then((res)=> res.json())
            .then((data)=>{console.log(data); setsubject(data)})
            .catch((err)=> console.log(err));
    };

    useEffect(()=>{
        loadSubject();
    },[]);
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!setsubjectName){
            alert("enter a subjet")
            return ;
        }

        fetch("http://localhost:5000/addsubject",{
            method:"POST",
            headers:{"Content-Type":"application/json",},
        body:JSON.stringify({subject_name:subjectName})
    })
        .then((res)=>res.json())
        .then((data)=>{
            alert(data.message);
            setsubjectName("")
            loadSubject();
        })
        .catch((err)=>console.log(err));
    };
  return (
    <div>
      <h3>Add-Subject</h3>
      <form onSubmit={handleSubmit}>

        <label htmlFor="">Add-Subject</label>
        <input type="text" name="subject" id=""  value={subjectName} onChange={e=>setsubjectName(e.target.value)}/>
         
         <button type='submit' >Add-Subject</button>


      </form>

      <h3>Subject-list</h3>
      <table border="1" cellPadding="10">
        <thead>
            <tr>
                <th>sr no.</th>
                <th>Subject id</th>
                <th>subject name</th>
            </tr>
        </thead>
        <tbody>
            {subjects.map((s,index)=>(
                <tr key={s.id}>
                    <td>{index+1}</td>
                    <td>{s.id}</td>
                    <td>{s.subject_name}</td>
                </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

export default AddSubject
