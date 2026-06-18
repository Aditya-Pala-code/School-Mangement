import React, { useEffect, useState } from "react";

function AddSubjectToClass() {

  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [assignedSubjects, setAssignedSubjects] = useState([]);

  // ✅ Load Classes & Subjects (only once)
  useEffect(() => {

    fetch("http://localhost:5000/classes")
      .then(res => res.json())
      .then(data => setClasses(data))
      .catch(err => console.log(err));

    fetch("http://localhost:5000/subject")
      .then(res => res.json())
      .then(data => setSubjects(data))
      .catch(err => console.log(err));

  }, []);

  // ✅ When Class Changes
  const handleClassChange = (id) => {
    setClassId(id);

    if (!id) return;

    fetch(`http://localhost:5000/class-subjects?class_id=${id}`)
      .then(res => res.json())
      .then(data => {
        console.log("Assigned Subjects:", data); // 🔍 debug
        setAssignedSubjects(data);
      })
      .catch(err => console.log(err));
  };

  // ✅ Add Subject To Class
  const addSubject = () => {

    if (!classId || !subjectId) {
      alert("Please select class and subject");
      return;
    }

    fetch("http://localhost:5000/add-subject-to-class", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        class_id: classId,
        subject_id: subjectId
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          alert(data.error);
        } else {
          alert(data.message);
          handleClassChange(classId); // 🔄 refresh list
        }
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Subject To Class</h2>

      {/* Select Class */}
      <select onChange={(e) => handleClassChange(e.target.value)}>
        <option value="">Select Class</option>
        {classes.map(c => (
          <option key={c.id} value={c.id}>
            {c.class_name} - {c.section}
          </option>
        ))}
      </select>

      {/* Select Subject */}
      <select onChange={(e) => setSubjectId(e.target.value)}>
        <option value="">Select Subject</option>
        {subjects.map(s => (
          <option key={s.id} value={s.id}>
            {s.subject_name}
          </option>
        ))}
      </select>

      <button onClick={addSubject}>Add</button>

      <h3>Assigned Subjects</h3>

      {assignedSubjects.length === 0 ? (
        <p>No subjects assigned</p>
      ) : (
        <ul>
          {assignedSubjects.map(s => (
            <li key={s.id}>{s.subject_name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AddSubjectToClass;