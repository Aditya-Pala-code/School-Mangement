import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");

  const navigate = useNavigate();

  // Load students
  useEffect(() => {
    fetch("http://localhost:5000/student")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setFilteredStudents(data);

        // Extract unique classes and sections
        const uniqueClasses = [...new Set(data.map((s) => s.class_name))];
        const uniqueSections = [...new Set(data.map((s) => s.section))];
        setClasses(uniqueClasses);
        setSections(uniqueSections);
      });
  }, []);

  // Filter students whenever class or section changes
  useEffect(() => {
    let filtered = students;

    if (selectedClass) {
      filtered = filtered.filter((s) => s.class_name === selectedClass);
    }

    if (selectedSection) {
      filtered = filtered.filter((s) => s.section === selectedSection);
    }

    setFilteredStudents(filtered);
  }, [selectedClass, selectedSection, students]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Students</h2>

      {/* Filters */}
      <div style={{ marginBottom: 20 }}>
        <label>
          Class:{" "}
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="">All</option>
            {classes.map((cls, i) => (
              <option key={i} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </label>

        <label style={{ marginLeft: 20 }}>
          Section:{" "}
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
          >
            <option value="">All</option>
            {sections.map((sec, i) => (
              <option key={i} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Student Table */}
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Roll</th>
            <th>Name</th>
            <th>Class</th>
            <th>Section</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s.id}>
              <td>{s.roll_no}</td>
              <td>{s.name}</td>
              <td>{s.class_name}</td>
              <td>{s.section}</td>
              <td>
                <button
                  onClick={() =>
                    navigate(`/adasboard/fees/payfee/${s.id}`)
                  }
                >
                  Pay Fee
                </button>
              </td>
            </tr>
          ))}
          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
