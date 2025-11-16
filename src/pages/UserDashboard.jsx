import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";
import classes from "../styles/AdminDashboard.module.css"; // reuse admin styles

export default function UserDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  // Load only logged-in user's tasks
  useEffect(() => {
    const loadTasks = async () => {
      const taskSnap = await getDocs(collection(db, "tasks"));
      const userTasks = taskSnap.docs
        .map((docu) => ({ id: docu.id, ...docu.data() }))
        .filter((task) => task.assignedTo === currentUser.uid);

      setTasks(userTasks);
    };

    loadTasks();
  }, [currentUser.uid]);

  // 🔥 Update Status Function
  const updateStatus = async (taskId, newStatus) => {
    try {
      await updateDoc(doc(db, "tasks", taskId), {
        status: newStatus,
      });

      // Update UI instantly
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, status: newStatus } : t
        )
      );

      alert("Status updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      <nav className={classes.navbar}>
        <div className={classes.brand}>
          <h2>My Tasks</h2>
        </div>
        <ul className={classes.navLinks}>
          <li>
            <button className={classes.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>

      <div className={classes.taskContainer}>
        {tasks.length === 0 ? (
          <p className={classes.noTask}>No tasks assigned to you.</p>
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
                  <strong>Priority:</strong> {task.priority}
                </p>
              </div>

              {/* 🔥 Status Update Dropdown */}
              <div className={classes.infoRow}>
                <strong>Status:</strong>
                <select
                  value={task.status}
                  className={classes.statusDropdown}
                  onChange={(e) =>
                    updateStatus(task.id, e.target.value)
                  }
                  style={{
                    marginLeft: "10px",
                    padding: "5px",
                    borderRadius: "6px",
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <hr />

              <div className={classes.icons}>
                <button
                  className={classes.view}
                  onClick={() => navigate(`/task/${task.id}`)}
                >
                  👁️ View
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
