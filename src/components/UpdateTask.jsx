import React, { useState, useEffect } from "react";
import { doc, getDoc, updateDoc, collection, getDocs, query, where, Timestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate, useParams } from "react-router-dom";
import classes from "../styles/AddTask.module.css";

const UpdateTask = () => {
  const { taskId } = useParams(); // Get ID from URL
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("LOW");
  const [employee, setEmployee] = useState("");
  const [employees, setEmployees] = useState([]);

  // Fetch employees
  useEffect(() => {
    const fetchEmployees = async () => {
      const q = query(collection(db, "users"), where("role", "==", "user"));
      const snapshot = await getDocs(q);
      const empList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setEmployees(empList);
    };
    fetchEmployees();
  }, []);

  // Fetch existing task info
  useEffect(() => {
    const fetchTask = async () => {
      const ref = doc(db, "tasks", taskId);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();
        setTitle(data.title);
        setDescription(data.description);
        setDueDate(data.dueDate.toDate().toISOString().split("T")[0]); // Convert timestamp to yyyy-mm-dd
        setPriority(data.priority);
        setEmployee(data.assignedTo);
      }
    };

    fetchTask();
  }, [taskId]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const ref = doc(db, "tasks", taskId);

      await updateDoc(ref, {
        title,
        description,
        dueDate: Timestamp.fromDate(new Date(dueDate)),
        priority,
        assignedTo: employee,
      });

      alert("Task updated successfully!");
      navigate("/admin-dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to update task");
    }
  };

  return (
    <div className={classes.pageContainer}>
      <div className={classes.container}>
        <h2 className={classes.title}>Update Task</h2>

        <form onSubmit={handleUpdate}>
          
          <div className={classes.formGroup}>
            <label className={classes.label}>Title</label>
            <input 
              className={classes.input} 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              required 
            />
          </div>

          <div className={classes.formGroup}>
            <label className={classes.label}>Description</label>
            <textarea 
              className={classes.textarea}
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              required 
            />
          </div>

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

          <div className={classes.formGroup}>
            <label className={classes.label}>Assign to Employee</label>
            <select 
              className={classes.select}
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              required
            >
              <option value="">Select</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.username}</option>
              ))}
            </select>
          </div>

          <button className={classes.button} type="submit">
            Update Task
          </button>

          <button
            type="button"
            className={`${classes.button} ${classes.backButton}`}
            onClick={() => navigate("/admin-dashboard")}
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTask;
