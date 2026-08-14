import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import "../../styles/dashboard.css";
import Navbar from "../../components/Navbar";

const StudentDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
<>
<Navbar/>
      <div className="dashboard-header">

        <h1>Student Dashboard</h1>

        <p>
          Welcome back, {user?.name}
        </p>

      </div>

      <section className="dashboard-cards">

        <div
          className="dashboard-card"
          onClick={() => navigate("/student/profile")}
        >
          <h3>Profile</h3>

          <p>
            View and update your profile
          </p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/student/attendance")}
        >
          <h3>Attendance</h3>

          <p>
            Mark today's attendance
          </p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/student/history")}
        >
          <h3>History</h3>

          <p>
            View your attendance history
          </p>
        </div>

      </section>

      <section className="welcome-section">

        <h2>
          Student Attendance System
        </h2>

        <p>
          Mark your daily attendance and view
          your complete attendance history.
        </p>

      </section>
</>
    );
};

export default StudentDashboard;