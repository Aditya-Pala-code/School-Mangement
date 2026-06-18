import React, { useEffect, useState } from "react";

function AddMarks() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [subject, setSubject] = useState("");
  const [exam, setExam] = useState("");
  const [marks, setMarks] = useState({});

  // 🔥 Load Data
  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/teacher/load-marks-data", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        }
      });

      const data = await res.json();

      setStudents(data.students || []);
      setSubjects(data.subjects || []);
      setExams(data.exams || []);

    } catch (err) {
      console.log("Load Error:", err);
    }
  };

  useEffect(() => {
  const fetchData = async () => {
    await loadData();
  };

  fetchData();
}, []);


  // 🔥 Handle Marks Input
  const handleMarks = (studentId, value) => {
    setMarks(prev => ({
      ...prev,
      [studentId]: value
    }));
  };

  // 🔥 Submit Marks
  const submitMarks = async () => {
    if (!subject || !exam) {
      alert("Please select subject and exam");
      return;
    }

    const token = localStorage.getItem("token");

    const formatted = Object.keys(marks).map(id => ({
      student_id: parseInt(id),
      marks: parseInt(marks[id]) || 0
    }));

    try {
      const res = await fetch("http://localhost:5000/teacher/add-marks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          subject_id: parseInt(subject),
          exam_type_id: parseInt(exam),
          marks: formatted
        })
      });

      const data = await res.json();

      alert(data.message || "Marks saved");

      // optional reset
      setMarks({});

    } catch (err) {
      console.log("Submit Error:", err);
    }
  };

  return (
    <div>
      <h2>Add Marks</h2>

      {/* Subject */}
      <select value={subject} onChange={(e) => setSubject(e.target.value)}>
        <option value="">Select Subject</option>
        {subjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.subject_name}
          </option>
        ))}
      </select>

      {/* Exam */}
      <select value={exam} onChange={(e) => setExam(e.target.value)}>
        <option value="">Select Exam</option>
        {exams.map((e) => (
          <option key={e.id} value={e.id}>
            {e.exam_name}
          </option>
        ))}
      </select>

      {/* Table */}
      <table border="1">
        <thead>
          <tr>
            <th>Roll</th>
            <th>Name</th>
            <th>Marks</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.roll_no}</td>
                <td>{student.name}</td>
                <td>
                  <input
                    type="number"
                    value={marks[student.id] || ""}
                    onChange={(e) =>
                      handleMarks(student.id, e.target.value)
                    }
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No students found</td>
            </tr>
          )}
        </tbody>
      </table>

      <button onClick={submitMarks}>Save Marks</button>
    </div>
  );
}

export default AddMarks;
