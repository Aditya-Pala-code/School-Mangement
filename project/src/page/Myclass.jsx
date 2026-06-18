import { useEffect, useState } from "react";

const MyClass = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again");
      window.location.href = "/";
      return;
    }

    fetch("http://localhost:5000/teacher/my-class-students", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then(data => {
        setStudents(data);
        setLoading(false); // ✅ yaha hona chahiye
      })
      .catch(err => {
        console.error(err);
        alert("Please login again");
        localStorage.removeItem("token");
        window.location.href = "/"; 
      });

  }, []);

  if (loading) return <h3>Loading students...</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Class Students</h2>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map(stu => (
              <tr key={stu.id}>
                <td>{stu.roll_no}</td>
                <td>{stu.name}</td>
                <td>{stu.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyClass;
