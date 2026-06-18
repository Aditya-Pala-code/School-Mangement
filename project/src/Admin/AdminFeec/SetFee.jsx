import React, { useEffect, useState } from 'react'

function SetFee() {
  const [classes, setClasses] = useState([])
  const [feeHead, setFeeHead] = useState([])
  const [feeList, setFeeList] = useState([])

  const [classId, setClassId] = useState("")
  const [feeHeadId, setFeeHeadId] = useState("")
  const [amount, setAmount] = useState("")
  const [editId, setEditId] = useState(null)

  const loadFeeList = () => {
    fetch("http://localhost:5000/setfeelist")
      .then(res => res.json())
      .then(data => setFeeList(data))
  }

  useEffect(() => {
    fetch("http://localhost:5000/classes")
      .then(res => res.json())
      .then(data =>{console.log(data); setClasses(data)})


    fetch("http://localhost:5000/feehead")
      .then(res => res.json())
      .then(data => setFeeHead(data))

    loadFeeList();
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!classId || !feeHeadId || !amount) {
      alert("All fields required")
      return
    }

    const url = editId
      ? `http://localhost:5000/updatefee/${editId}`
      : "http://localhost:5000/setfee"

    const method = editId ? "PUT" : "POST"

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class_id: classId,
        fee_head_id: feeHeadId,
        amount: amount
      })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message)
        setAmount("")
        setEditId(null)
        loadFeeList()
      })
  }

  const handleEdit = (item) => {
    setClassId(item.class_id)
    setFeeHeadId(item.fee_head_id)
    setAmount(item.amount)
    setEditId(item.id)
  }

  return (
    <div>
      <h3>{editId ? "Edit Fee" : "Set Fee"}</h3>

      <form onSubmit={handleSubmit}>
        <label>Class</label>
        <select value={classId} onChange={(e) => setClassId(e.target.value)}>
          <option value="" >Select Class</option>
          {classes.map(c => (
            <option key={c.id}  value={c.id}>{c.class_name}</option>
          ))}
        </select>

        <label>Fee Head</label>
        <select value={feeHeadId} onChange={e => setFeeHeadId(e.target.value)}>
          <option value="">Select Fee Head</option>
          {feeHead.map(f => (
            <option key={f.id} value={f.id}>{f.head_name}</option>
          ))}
        </select>

        <label>Amount</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <button>{editId ? "Update Fee" : "Set Fee"}</button>
      </form>

      <h3>Fee List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Class</th>
            <th>Fee Head</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {feeList.map(f => (
            <tr key={f.id}>
              <td>{f.class_name}</td>
              <td>{f.head_name}</td>
              <td>{f.amount}</td>
              <td>
                <button onClick={() => handleEdit(f)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SetFee
