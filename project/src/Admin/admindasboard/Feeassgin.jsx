import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // react-router-dom ka hook

function Feeassgin() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);

  const [classId, setClassId] = useState("");
  const [section, setSection] = useState("");

  const navigate = useNavigate(); // navigation hook

  useEffect(() => {
    fetch("http://localhost:5000/classes")
      .then((res) => res.json())
      .then((data) => setClasses(data));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/student")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  // ✅ FILTER ONLY AFTER BOTH SELECTED
  const filteredStudents =
    classId && section
      ? students.filter((s) => s.class_id == classId && s.section === section)
      : [];

  return (
    <div>
      <h3>Set Student Fee</h3>

      <label>Class</label>
      <select value={classId} onChange={(e) => setClassId(e.target.value)}>
        <option value="">Select Class</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.class_name}
          </option>
        ))}
      </select>

      <label>Section</label>
      <select value={section} onChange={(e) => setSection(e.target.value)}>
        <option value="">Select Section</option>
        <option value="A">A</option>
        <option value="B">B</option>
      </select>

      <table border="1">
        <thead>
          <tr>
            <th>Roll</th>
            <th>Name</th>
            <th>Action</th> {/* New column for button */}
          </tr>
        </thead>
        <tbody>
          {!classId || !section ? (
            <tr>
              <td colSpan="3">Please select class and section</td>
            </tr>
          ) : filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="3">No Students Found</td>
            </tr>
          ) : (
            filteredStudents.map((s) => (
              <tr key={s.id}>
                <td>{s.roll_no}</td>
                <td>{s.name}</td>
                <td>
                  <button
                    onClick={
                      () => navigate(`/adasboard/fees/assign_fee/${s.id}`) // full path
                    }
                  >
                    Assign Fee
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Feeassgin;
