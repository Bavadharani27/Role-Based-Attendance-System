import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/dashboard.css";
import Navbar from "../../components/Navbar";

const HMDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <>
    <Navbar/>
      <div className="dashboard-header">
        <div>
          <h1>HM Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
      </div>

      <section className="dashboard-cards">

        <div
          className="dashboard-card"
          onClick={() => navigate("/hm/profile")}
        >
          <h3>Profile</h3>
          <p>View and update HM profile</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/hm/students")}
        >
          <h3>Student Attendance</h3>
          <p>View overall student attendance</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/hm/teachers")}
        >
          <h3>Teacher Attendance</h3>
          <p>View teacher attendance history</p>
        </div>

      </section>

      <section className="welcome-section">
        <h2>Head Master Attendance System</h2>

        <p>
          Monitor overall student and teacher attendance
          records from this dashboard.
        </p>
      </section>
    </>
  );
};

export default HMDashboard;