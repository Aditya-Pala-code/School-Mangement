import { useEffect, useState } from "react";

function FeePaymentReport() {
  const [rows, setRows] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    let url = "http://localhost:5000/fee-payments-report";

    if (fromDate && toDate) {
      url += `?from=${fromDate}&to=${toDate}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(setRows);
  }, [fromDate, toDate]); // ✅ dependency fixed

  return (
    <div style={{ padding: 20 }}>
      <h2>Fee Payment Report</h2>

      {/* Date Filter */}
      <div style={{ marginBottom: 10 }}>
        From:
        <input type="date" value={fromDate}
          onChange={e => setFromDate(e.target.value)} />

        To:
        <input type="date" value={toDate}
          onChange={e => setToDate(e.target.value)} />
      </div>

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
          {rows.map((r, i) => (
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

export default FeePaymentReport;
