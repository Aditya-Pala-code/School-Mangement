import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function PayFeeMultiHead() {
  const { studentId } = useParams();
  const navigate=useNavigate()
  const [fees, setFees] = useState([]);
  const [student, setStudent] = useState({});

  useEffect(() => {
    fetch(`http://localhost:5000/student-fees/${studentId}`)
      .then((res) => res.json())
      .then((data) => {
        setStudent(data.student);
        setFees(data.fees.map((f) => ({ ...f, pay_now: 0 })));
      })
      .catch((err) => console.log(err));
  }, [studentId]);

  const handleChange = (i, val) => {
    const copy = [...fees];
    const due = copy[i].amount - copy[i].paid;
    copy[i].pay_now = Math.min(Number(val), due);
    setFees(copy);
  };

  const totalPay = fees.reduce((sum, f) => sum + Number(f.pay_now), 0);

  const submitPayment = () => {
    fetch("http://localhost:5000/pay-fee-multi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: studentId,
        payments: fees
          .filter((f) => f.pay_now > 0)
          .map((f) => ({
            student_fee_id: f.student_fee_id,
            amount: f.pay_now,
          })),
      }),
    })
      .then((res) => res.json())
      .then(() => alert("Fee Paid Successfully"))
      .catch((err) => console.log(err));
      navigate("/adasboard/fees/dailyFeePayment")
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Pay Fee</h2>
      <h3>
        {student.name} | {student.class_name}
      </h3>

      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Fee Head</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Due</th>
            <th>Pay Now</th>
          </tr>
        </thead>
        <tbody>
          {fees.map((f, i) => (
            <tr key={i}>
              <td>{f.head_name}</td>
              <td>{f.amount}</td>
              <td>{f.paid}</td>
              <td>{f.amount - f.paid}</td>
              <td>
                <input
                  type="number"
                  value={f.pay_now}
                  onChange={(e) => handleChange(i, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total Paying: ₹{totalPay}</h3>
      <button onClick={submitPayment}>Confirm Payment</button>
    </div>
  );
}

export default PayFeeMultiHead;
