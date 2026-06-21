import React, { useState } from "react";
import "./App.css";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "Pending",
    };

    setAssignments([...assignments, newAssignment]);
    setTitle("");
    setSubject("");
    setDueDate("");
  };

  const updateStatus = (id, status) => {
    setAssignments(
      assignments.map((assignment) =>
        assignment.id === id
          ? { ...assignment, status }
          : assignment
      )
    );
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((a) => a.subject === filter);

  const submittedCount = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;

  const pendingCount = assignments.filter(
    (a) => a.status === "Pending"
  ).length;

  const lateCount = assignments.filter(
    (a) => a.status === "Late"
  ).length;

  const subjects = [...new Set(assignments.map((a) => a.subject))];

  return (
    <div className="container">
      <h1 className="title">
      College Assignment Submission Tracker
      </h1>

      <div className="form">
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button onClick={addAssignment}>Add Assignment</button>
      </div>

      <div className="dashboard">
        <h2>Dashboard Summary</h2>
        <p>Submitted: {submittedCount}</p>
        <p>Pending: {pendingCount}</p>
        <p>Late: {lateCount}</p>
      </div>

      <div className="filter">
        <label>Filter by Subject: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          {subjects.map((sub, index) => (
            <option key={index} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredAssignments.map((assignment) => (
            <tr key={assignment.id}>
              <td>{assignment.title}</td>
              <td>{assignment.subject}</td>
              <td>{assignment.dueDate}</td>
              <td>{assignment.status}</td>
              <td>
                <select
                  value={assignment.status}
                  onChange={(e) =>
                    updateStatus(assignment.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Late">Late</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;