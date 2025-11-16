import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import UserRoute from "./components/UserRoute";
import AdminRoute from "./components/AdminRoute";
import PublicRoute from "./components/PublicRoute";
import Home from "./pages/Home";
import AddTask from "./components/AddTask";
import UpdateTask from "./components/UpdateTask";
import TaskDetails from "./components/TaskDetails";


export default function App() {
  return (
    
    <AuthProvider>
      <Router>
        <Routes>
   <Route path="/add-task" element={<AddTask />} />
   <Route path="/update-task/:taskId" element={<UpdateTask />} />
   <Route path="/task/:id" element={<TaskDetails />} />


          <Route path="/" element={<Home />} />
          <Route
              path="/signup"
              element={
                <PublicRoute>
                  <Signup />
                </PublicRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
          <Route
            path="/admin-dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/user-dashboard"
            element={
              <UserRoute>
                <UserDashboard />
              </UserRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
