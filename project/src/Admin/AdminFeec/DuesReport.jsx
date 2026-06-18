import { useEffect, useState } from "react";

function DuesReport() {
  const [rows, setRows] = useState([]);
  const [classes, setClasses] = useState([]);
  const [feeHeads, setFeeHeads] = useState([]);

  const [classId, setClassId] = useState("");
  const [section, setSection] = useState("");
  const [feeHeadId, setFeeHeadId] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/classes")
      .then(res => res.json())
      .then(setClasses);

    fetch("http://localhost:5000/feehead")
      .then(res => res.json())
      .then(setFeeHeads);
  }, []);

  useEffect(() => {
    let url = "http://localhost:5000/dues-report?";
    if (classId) url += `class_id=${classId}&`;
    if (section) url += `section=${section}&`;
    if (feeHeadId) url += `fee_head_id=${feeHeadId}`;

    fetch(url)
      .then(res => res.json())
      .then(setRows);
  }, [classId, section, feeHeadId]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Dues Report</h2>

      {/* Filters */}
      <div style={{ marginBottom: 10 }}>
        <select onChange={e => setClassId(e.target.value)}>
          <option value="">All Classes</option>
          {classes.map(c => (
            <option key={c.id} value={c.id}>{c.class_name}</option>
          ))}
        </select>

        <select onChange={e => setSection(e.target.value)}>
          <option value="">All Sections</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>

        <select onChange={e => setFeeHeadId(e.target.value)}>
          <option value="">All Fee Heads</option>
          {feeHeads.map(f => (
            <option key={f.id} value={f.id}>{f.head_name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Section</th>
            <th>Fee Head</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.student_name}</td>
              <td>{r.class_name}</td>
              <td>{r.section}</td>
              <td>{r.head_name}</td>
              <td>₹{r.total_fee}</td>
              <td>₹{r.paid}</td>
              <td style={{ color: "red" }}>₹{r.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DuesReport;
