import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function AssignFeePage() {
  const { studentId } = useParams();
  const [student, setStudent] = useState({});
  const [fees, setFees] = useState([]);
  const navigate = useNavigate();

 useEffect(() => {
  console.log(studentId);
  fetch(`http://localhost:5000/student/${studentId}`)
    .then(res => {
      if (!res.ok) throw new Error("Student not found");
      return res.json();
    })
    .then(data => setStudent(data))
    
    .catch(err => {
      console.error(err);
      alert("Student not found or backend issue!");
    });
}, [studentId]);

  useEffect(() => {
  if (!student?.class_id) return; // safe check
  fetch(`http://localhost:5000/class_fees/${student.class_id}`)
    .then(res => res.json())
    .then(data => {
      const feeArray = data.map(f => ({
        class_fee_id: f.class_fee_id,
        fee_head_id: f.fee_head_id,
        name: f.name,
        amount: f.amount
      }));
      setFees(feeArray);
    });
}, [student.class_id]);

  const handleChange = (fee_head_id, value) => {
    setFees(fees.map(f => f.fee_head_id == fee_head_id ? {...f, amount: value} : f));
  };

  const handleSubmit = async () => {
    const payload = {
      student_id: studentId,
      fees: fees.map(f => ({
        fee_head_id: f.fee_head_id,
        amount: f.amount
      }))
    };

    await fetch("http://localhost:5000/assign_fee", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    });

    alert("Fee assigned successfully!");
    navigate("/adasboard/fees/feeassgin"); // ✅
  };

  if (!student.name) return <div>Loading student info...\n no student found</div>; 

  return (
    <div style={{padding: "20px"}}>
      <h3>Assign Fee for: {student.name} (Class: {student.class_name})</h3>

      {fees.length === 0 ? (
        <div>Loading fee heads...</div>
      ) : (
        fees.map(f => (
          <div key={f.fee_head_id} style={{marginBottom: "10px"}}>
            <label style={{marginRight:"10px"}}>{f.name}:</label>
            <input
              type="number"
              value={f.amount}
              onChange={(e) => handleChange(f.fee_head_id, e.target.value)}
            />
          </div>
        ))
      )}

      <button onClick={handleSubmit} style={{marginTop:"20px"}}>Submit Fee</button>
    </div>
  );
}

export default AssignFeePage;
