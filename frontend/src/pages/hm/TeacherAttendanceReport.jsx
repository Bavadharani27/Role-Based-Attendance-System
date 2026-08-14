import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/report.css";

const TeacherAttendanceReport = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login again");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/teacher-attendance/all",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAttendance(response.data.attendance || []);
      } catch (error) {
        console.error(error.response?.data || error.message);

        setError(
          error.response?.data?.message ||
            "Failed to load teacher attendance"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  if (loading) {
    return (
      <div className="student-attendance-container">
        <div className="loading-message">
          Loading teacher attendance...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-attendance-container">
        <div className="error-message">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="student-attendance-container">
      <div className="student-attendance-header">
        <div>
          <h2>Teacher Attendance Report</h2>
          <p>View teacher attendance records</p>
        </div>
      </div>

      <div className="attendance-card">
        {attendance.length === 0 ? (
          <div className="empty-message">
            No teacher attendance records found.
          </div>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Teacher Name</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((item) => (
                <tr key={item._id}>
                  <td>
                    {item.teacher?.name ||
                      item.teacherName ||
                      item.name ||
                      "N/A"}
                  </td>

                  <td>
                    {item.date
                      ? new Date(item.date).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    <span
                      className={
                        item.status === "Present"
                          ? "status-present"
                          : "status-absent"
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TeacherAttendanceReport;