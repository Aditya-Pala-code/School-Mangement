import React, { useEffect, useState } from 'react'

function FeeHead() {
  const [feehead, setfeehead] = useState("")
  const [feeHead, setfeeHead] = useState([])
  const [editId, setEditId] = useState(null)

  const loadfeehead = () => {
    fetch("http://localhost:5000/feehead")
      .then(res => res.json())
      .then(data => setfeeHead(data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    loadfeehead()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!feehead) {
      alert("Enter fee head")
      return
    }

    const url = editId
      ? `http://localhost:5000/updatefeehead/${editId}`
      : "http://localhost:5000/addfeehead"

    const method = editId ? "PUT" : "POST"

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ head_name: feehead })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message)
        setfeehead("")
        setEditId(null)
        loadfeehead()
      })
  }

  const handleEdit = (item) => {
    setfeehead(item.head_name)
    setEditId(item.id)
  }

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure?")) return

    fetch(`http://localhost:5000/deletefeehead/${id}`, {
      method: "DELETE"
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message)
        loadfeehead()
      })
  }

  return (
    <div>
      <h3>{editId ? "Edit Fee Head" : "Add Fee Head"}</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter fee head"
          value={feehead}
          onChange={e => setfeehead(e.target.value)}
        />
        <button>{editId ? "Update" : "Add"}</button>
      </form>

      <h3>Fee Head List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Sr</th>
            <th>ID</th>
            <th>Fee Head</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {feeHead.map((m, index) => (
            <tr key={m.id}>
              <td>{index + 1}</td>
              <td>{m.id}</td>
              <td>{m.head_name}</td>
              <td>
                <button onClick={() => handleEdit(m)}>Edit</button>
                <button onClick={() => handleDelete(m.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default FeeHead
