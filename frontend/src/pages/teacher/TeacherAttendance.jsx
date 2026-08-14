import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import "../../styles/attendance.css";

const TeacherAttendance = () => {
  const { user, token } = useAuth();

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!status) {
      setError("Please select Present or Absent");
      return;
    }

    if (!token) {
      setError("Please login again");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/teacher-attendance/mark",
        {
          status
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message ||
          "Attendance marked successfully"
      );

      setStatus("");

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to mark attendance"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="attendance-container">

        <div className="attendance-form-card">

          <div className="attendance-form-header">
            <h1>Mark Attendance</h1>

            <p>
              Submit your attendance for today
            </p>
          </div>

          <div className="student-info">

            <div className="info-item">
              <span>Name</span>
              <strong>
                {user?.name || "-"}
              </strong>
            </div>

            <div className="info-item">
              <span>Email</span>
              <strong>
                {user?.email || "-"}
              </strong>
            </div>

            <div className="info-item">
              <span>Role</span>
              <strong>
                {user?.role || "Teacher"}
              </strong>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="status-section">

              <h3>Attendance Status</h3>

              <div className="status-options">

                <label
                  className={`status-option ${
                    status === "Present"
                      ? "selected-present"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value="Present"
                    checked={status === "Present"}
                    onChange={(e) =>
                      setStatus(e.target.value)
                    }
                  />

                  <span>Present</span>
                </label>

                <label
                  className={`status-option ${
                    status === "Absent"
                      ? "selected-absent"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value="Absent"
                    checked={status === "Absent"}
                    onChange={(e) =>
                      setStatus(e.target.value)
                    }
                  />

                  <span>Absent</span>
                </label>

              </div>

            </div>

            {message && (
              <div className="success-message">
                {message}
              </div>
            )}

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="attendance-submit"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : "Submit Attendance"}
            </button>

          </form>

        </div>

      </main>
    </>
  );
};

export default TeacherAttendance;