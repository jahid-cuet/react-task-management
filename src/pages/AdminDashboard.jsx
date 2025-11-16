import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";
import classes from "../styles/AdminDashboard.module.css";

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  // Load tasks & employees
  useEffect(() => {
    const loadData = async () => {
      // Fetch employees first
      const userSnap = await getDocs(collection(db, "users"));
      const userData = {};
      userSnap.docs.forEach((doc) => {
        userData[doc.id] = doc.data().username;
      });
      setEmployees(userData);

      // Fetch tasks
      const taskSnap = await getDocs(collection(db, "tasks"));
      const taskList = taskSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setTasks(taskList);
    };

    loadData();
  }, []);

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  const handleDelete = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "tasks", taskId));

      // Remove from UI instantly
      setTasks((prev) => prev.filter((t) => t.id !== taskId));

      alert("Task deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete task");
    }
  };

  return (
    <>
      <nav className={classes.navbar}>
        <div className={classes.brand}>
          <Link to="/admin-dashboard" className={classes.homeLink}>
            <h2>Todo</h2>
          </Link>
        </div>

        <ul className={classes.navLinks}>
          <li>
            <Link to="/admin-dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/add-task">Post Task</Link>
          </li>
          <li>
            <button className={classes.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* TASK CARDS */}
      <div className={classes.taskContainer}>
        {tasks.length === 0 ? (
          <p className={classes.noTask}></p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className={classes.taskCard}>
              <h3 className={classes.taskTitle}>{task.title}</h3>

              <p className={classes.desc}>{task.description}</p>

              <hr />

              <div className={classes.infoRow}>
                <p>
                  <strong>Due Date:</strong>{" "}
                  {task.dueDate.toDate().toDateString()}
                </p>
                <p>
                  <strong>Employee:</strong>{" "}
                  {employees[task.assignedTo] || "Unknown"}
                </p>
              </div>

              <div className={classes.infoRow}>
                <p>
                  <strong>Priority:</strong> {task.priority}
                </p>
                <p>
                  <strong>Status:</strong> {task.status.toUpperCase()}
                </p>
              </div>

              <hr />

              <div className={classes.icons}>
                <button
                  className={classes.view}
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/task/${task.id}`)}
                >
                  👁️ View
                </button>

                <button
                  className={classes.editBtn}
                  onClick={() => navigate(`/update-task/${task.id}`)}
                >
                  ✏️ Edit
                </button>

                <button
                  className={classes.delete}
                  onClick={() => handleDelete(task.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
