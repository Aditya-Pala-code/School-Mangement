import React, { useEffect, useState } from "react";

function Addclass() {
  const [className, setclassName] = useState("");
  const [classes,setclasses]=useState([]);

  const loadClasses = () => {
  fetch("http://localhost:5000/classes")
    .then((res) => res.json())   // ✅ brackets added
    .then((data) => setclasses((data)) )
    .catch((err) => console.log(err));
    
};

  useEffect(()=>{
    loadClasses();
  },[]);
  const handleSubmit=(e)=>{
    e.preventDefault();
    if(!className){
        alert("enter a class")
        return;
      }
    
    fetch("http://localhost:5000/addclass", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({class_name:className}),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        setclassName("");
        loadClasses();
      })
      .catch((err) => console.log(err));
  };
  return (
    <div>
      <h3>Add-classes</h3>
      <form onSubmit={handleSubmit}>


      <label htmlFor="">Add class</label>
      <input
        type="text"
        name="class"
        id=""
        value={className}
        onChange={(e) => setclassName(e.target.value)}
      />
      <button type="submit">Add-class</button>
        </form>
        <h3>class-list</h3>
        {/* <ul>
          {classes.map((c)=>(
            <li key={c.id}>{c.class_name}</li>
          ))}
        </ul> */}
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>sr no.</th>
              <th>class id</th>
              <th>class name</th>
            </tr>
          </thead>
          <tbody>
            
            {classes.map((c,index)=>(
              <tr key={c.id}>
              <td>{index+1}</td>
              <td>{c.id}</td>
              <td>{c.class_name}</td>
              </tr>
            ))}
            
          </tbody>

        </table>

    </div>
  );
}

export default Addclass;
