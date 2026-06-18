import { useEffect, useState } from "react";

function DailyFeeReport() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/daily-fee-payments")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Daily Fee Payment Report</h2>

      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Class</th>
            <th>Fee Head</th>
            <th>Paid Amount</th>
            <th>Mode</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r, i) => (
            <tr key={i}>
              <td>{r.payment_date}</td>
              <td>{r.student_name}</td>
              <td>{r.class_name}</td>
              <td>{r.head_name}</td>
              <td>₹{r.paid_amount}</td>
              <td>{r.payment_mode}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DailyFeeReport;
