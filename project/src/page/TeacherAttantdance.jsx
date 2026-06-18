import  { useEffect, useState } from "react";

const TeacherAttendance = () => {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [summary, setSummary] = useState({
    total: 0,
    present: 0,
    absent: 0,
  });

  const token = localStorage.getItem("token");
  // console.log(token)

  // ---------------- FETCH STUDENTS ----------------
  const fetchStudents = () => {
    fetch("http://localhost:5000/teacher/my-class-students", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        // console.log(data)
       setAttendance({});
  setSummary({
    total: data.length,
    present: 0,
    absent: 0,
  });
      });
  };

  
  // ---------------- UPDATE SUMMARY ----------------
  const updateSummary = (attendanceData) => {
  let present = 0;
  let absent = 0;

  students.forEach((student) => {
    if (attendanceData[student.id] === "Present") present++;
    if (attendanceData[student.id] === "Absent") absent++;
  });

  setSummary({
    total: students.length,
    present,
    absent,
  });
};


  // ---------------- FETCH TODAY ATTENDANCE ----------------
  const fetchTodayAttendance = () => {
    fetch("http://localhost:5000/teacher/today-attendance", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setAttendance(data);
        updateSummary(data);
      });
  };

  useEffect(() => {
    fetchStudents();
    fetchTodayAttendance();
  }, []);


  // ---------------- HANDLE CHANGE ----------------
  const handleChange = (studentId, status) => {
  const updated = {
    ...attendance,
    [studentId]: status,
  };

  setAttendance(updated);
  updateSummary(updated);
};


  // ---------------- SUBMIT ----------------
  const handleSubmit = () => {
    fetch("http://localhost:5000/teacher/mark-attendance", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ attendance }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("Attendance Saved Successfully ✅");
        }
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Class Attendance</h2>

      <div style={{ marginBottom: "20px" }}>
        <strong>Total:</strong> {summary.total} <br />
        <strong>Present:</strong> {summary.present} <br />
        <strong>Absent:</strong> {summary.absent}
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.roll_no}</td>
              <td>{student.name}</td>

              <td>
                <input
                  type="radio"
                  name={`attendance-${student.id}`}
                  checked={attendance[student.id] === "Present"}
                  onChange={() => handleChange(student.id, "Present")}
                />
              </td>

              <td>
                <input
                  type="radio"
                  name={`attendance-${student.id}`}
                  checked={attendance[student.id] === "Absent"}
                  onChange={() => handleChange(student.id, "Absent")}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={handleSubmit}>Submit Attendance</button>
    </div>
  );
};

export default TeacherAttendance;
