import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs, query, where, Timestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import classes from "../styles/AddTask.module.css";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("LOW");
  const [employee, setEmployee] = useState("");
  const [employees, setEmployees] = useState([]);

  const navigate = useNavigate();

  // Fetch users with role "user"
  useEffect(() => {
    const fetchEmployees = async () => {
      const q = query(collection(db, "users"), where("role", "==", "user"));
      const querySnapshot = await getDocs(q);

      const employeeList = [];
      querySnapshot.forEach((doc) => {
        employeeList.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setEmployees(employeeList);
    };

    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "tasks"), {
        title,
        description,
        dueDate: Timestamp.fromDate(new Date(dueDate)),
        priority,
        assignedTo: employee,
        status: "pending",
        createdAt: Timestamp.now(),
      });

      alert("Task added successfully!");
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("LOW");
      setEmployee("");
    } catch (error) {
      console.error(error);
      alert("Failed to add task");
    }
  };

  return (
    <div className={classes.pageContainer}>
      <div className={classes.container}>
        <h2 className={classes.title}>Add New Task</h2>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className={classes.formGroup}>
            <label className={classes.label}>Title</label>
            <input
              type="text"
              className={classes.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div className={classes.formGroup}>
            <label className={classes.label}>Description</label>
            <textarea
              className={classes.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Due Date */}
          <div className={classes.formGroup}>
            <label className={classes.label}>Due Date</label>
            <input
              type="date"
              className={classes.input}
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          {/* Priority */}
          <div className={classes.formGroup}>
            <label className={classes.label}>Priority</label>
            <select
              className={classes.select}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>

          {/* Employee Dropdown */}
          <div className={classes.formGroup}>
            <label className={classes.label}>Assign to Employee</label>
            <select
              className={classes.select}
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              required
            >
              <option value="">Select</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.username}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button type="submit" className={classes.button}>
            Add Task
          </button>

          {/* Back Button */}
          <button
            type="button"
            className={`${classes.button} ${classes.backButton}`}
            onClick={() => navigate("/admin-dashboard")}
          >
            Back to Dashboard
          </button>
        </form>
      </div>

       

    </div>
   
  );
};

export default AddTask;
