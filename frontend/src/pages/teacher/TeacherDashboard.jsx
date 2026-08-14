import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/dashboard.css";
import Navbar from "../../components/Navbar";

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
  <>
  <Navbar/>
      <div className="dashboard-header">
        <div>
          <h1>Teacher Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
      </div>

      <section className="dashboard-cards">

        <div
          className="dashboard-card"
          onClick={() => navigate("/teacher/profile")}
        >
          <h3>Profile</h3>
          <p>View and update your profile</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/teacher/attendance")}
        >
          <h3>Mark Attendance</h3>
          <p>Mark your daily attendance</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/teacher/history")}
        >
          <h3>My History</h3>
          <p>View your attendance history</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/teacher/students")}
        >
          <h3>Students History</h3>
          <p>View all student attendance</p>
        </div>

      </section>

      <section className="welcome-section">
        <h2>Teacher Attendance System</h2>

        <p>
          Manage your profile, mark your daily attendance
          and view student attendance history.
        </p>
      </section>
      </>
  );
};

export default TeacherDashboard;