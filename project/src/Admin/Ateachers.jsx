import { useEffect, useState } from "react";

function TeacherAdmin() {
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    subject_id: "",
    class_id: "",
    section:"",
    password: ""
  });

  // ================= LOAD DATA =================
  const loadTeachers = async () => {
    const res = await fetch("http://localhost:5000/admin/teacher/list");
    const data = await res.json();
    setTeachers(data);
  };

  const loadClasses = async () => {
    const res = await fetch("http://localhost:5000/classes");
    setClasses(await res.json());
  };

  const loadSubjects = async () => {
    const res = await fetch("http://localhost:5000/subject");
    setSubjects(await res.json());
  };

  useEffect(() => {
    const loadData = async () => {
      await loadSubjects();
      await loadTeachers();
      await loadClasses();
    };
    loadData();
  }, []);

  // ================= HANDLE CHANGE =================
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SUBMIT =================
  const handleSubmit = async e => {
    e.preventDefault();

    const url = form.id
      ? `http://localhost:5000/admin/teacher/update/${form.id}`
      : "http://localhost:5000/admin/teacher/add";

    const method = form.id ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    resetForm();
    loadTeachers();
  };

  // ================= EDIT =================
  const editTeacher = t => {
    setForm({
      id: t.id,
      name: t.name,
      email: t.email,
      phone: t.phone,
      subject_id: t.subject_id,
      class_id: t.class_id,
      section:t.section,
      password: ""
    });
  };

  // ================= DELETE =================
  const deleteTeacher = async id => {
    if (!window.confirm("Are you sure?")) return;

    await fetch(`http://localhost:5000/admin/teacher/delete/${id}`, {
      method: "DELETE"
    });
    loadTeachers();
  };

  // ================= STATUS TOGGLE =================
  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";

    await fetch(`http://localhost:5000/admin/teacher/status/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });

    loadTeachers();
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      email: "",
      phone: "",
      subject_id: "",
      class_id: "",
      section:"",
      password: ""
    });
  };

  // ================= UI =================
  return (
    <div style={{ padding: "20px" }}>
      <h2>Teacher Management</h2>

      {/* ===== FORM ===== */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        {/* SUBJECT */}
        <select
          name="subject_id"
          value={form.subject_id}
          onChange={handleChange}
        >
          <option value="">Select Subject</option>
          {subjects.map(s => (
            <option key={s.id} value={s.id}>
              {s.subject_name}
            </option>
          ))}
        </select>

        {/* CLASS */}
        <select
          name="class_id"
          value={form.class_id}
          onChange={handleChange}
        >
          <option value="">Select Class</option>
          {classes.map(c => (
            <option key={c.id} value={c.id}>
              {c.class_name}
            </option>
          ))}
        </select>

        <select
          name="section"
          value={form.section}
          onChange={handleChange}
        >
          <option value="">Select Class</option>
          <option value="A">A</option>
          <option value="B">B</option>
        
        </select>

        {/* PASSWORD ONLY FOR ADD */}
        {!form.id && (
          <input
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
        )}

        <button type="submit">
          {form.id ? "Update Teacher" : "Add Teacher"}
        </button>

        {form.id && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      {/* ===== TABLE ===== */}
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Class</th>
            <th>section</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {teachers.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>{t.subject_name}</td>
              <td>{t.class_name}</td>
              <td>{t.section}</td>

              <td>
                <span
                  style={{
                    color: t.status === "active" ? "green" : "red",
                    fontWeight: "bold"
                  }}
                >
                  {t.status}
                </span>
              </td>

              <td>
                <button onClick={() => editTeacher(t)}>Edit</button>

                <button onClick={() => deleteTeacher(t.id)}>Delete</button>

                <button
                  onClick={() => toggleStatus(t.id, t.status)}
                  // style={{
                  //   backgroundColor:
                  //     t.status === "active" ? "orange" : "green",
                  //   color: "white",
                  //   marginLeft: "5px"
                  // }}
                >
                  {t.status === "active" ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeacherAdmin;
