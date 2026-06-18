import  { useEffect, useState } from "react";
import "../Css/Classes.css"

function Classes() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [editId, setEditId] = useState(null);

  // ===== FILTER STATES (ONLY CLASS + SECTION) =====
  const [filterClass, setFilterClass] = useState("");
  const [filterSection, setFilterSection] = useState("");

  // ===== FORM STATE =====
  const [form, setForm] = useState({
    name: "",
    roll_no: "",
    class_id: "",
    section: "",
    email: "",
    phone: "",
  });

  // ---------- LOAD DATA ----------
  const loadClasses = async () => {
    const res = await fetch("http://localhost:5000/classes");
    const data = await res.json();
    setClasses(data);
    
  };

  const loadStudents = async () => {
    const res = await fetch("http://localhost:5000/student");
    const data = await res.json();
    setStudents(data);
    
  };

  useEffect(() => {
    // loadClasses();
    // loadStudents();

    const firstfunction=async ()=>{
      await loadClasses();
      await loadStudents();
    }
    firstfunction();
  }, []);

  // ---------- FILTER LOGIC ----------
  const filteredStudents = students.filter((s) =>
    (filterClass === "" || s.class_id == filterClass) &&
    (filterSection === "" || s.section === filterSection)
  );


  // ---------- SUBMIT ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.roll_no ||
      !form.class_id ||
      !form.section ||
      !form.email ||
      !form.phone
    ) {
      alert("All fields required");
      return;
    }

    const url = editId
      ? `http://localhost:5000/admin/student/update/${editId}`
      : "http://localhost:5000/addstudent";

    const method = editId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);

    setForm({
      name: "",
      roll_no: "",
      class_id: "",
      section: "",
      email: "",
      phone: "",
    });

    setEditId(null);
    loadStudents();
  };

  // ---------- EDIT ----------
  const handleEdit = (s) => {
    setForm({
      name: s.name,
      roll_no: s.roll_no,
      class_id: s.class_id,
      section: s.section,
      email: s.email,
      phone: s.phone,
    });
    setEditId(s.id);
  };

  // ---------- DELETE ----------
  const handleDelete = async (id) => {
    if (!window.confirm("Delete student?")) return;

    await fetch(`http://localhost:5000/admin/student/delete/${id}`, {
      method: "DELETE",
    });

    loadStudents();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{editId ? "Edit Student" : "Add Student"}</h2>

      {/* ========== FORM ========== */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Roll No"
          value={form.roll_no}
          onChange={(e) => setForm({ ...form, roll_no: e.target.value })}
        />

        <select
          value={form.class_id}
          onChange={(e) => setForm({ ...form, class_id: e.target.value })}
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.class_name}
            </option>
          ))}
        </select>

        <select
          value={form.section}
          onChange={(e) => setForm({ ...form, section: e.target.value })}
        >
          <option value="">Section</option>
          <option value="A">A</option>
          <option value="B">B</option>
        </select>

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <hr />

      {/* ========== FILTER SECTION ========== */}
      <h3>Filter Students</h3>

      <select
        value={filterClass}
        onChange={(e) => setFilterClass(e.target.value)}
      >
        <option value="">All Classes</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.class_name}
          </option>
        ))}
      </select>

      <select
        value={filterSection}
        onChange={(e) => setFilterSection(e.target.value)}
      >
        <option value="">All Sections</option>
        <option value="A">A</option>
        <option value="B">B</option>
      </select>

      <hr />

      {/* ========== TABLE ========== */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll</th>
            <th>Class</th>
            <th>Section</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="8">No Students Found</td>
            </tr>
          ) : (
            filteredStudents.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.roll_no}</td>
                <td>{s.class_name}</td>
                <td>{s.section}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Classes;
