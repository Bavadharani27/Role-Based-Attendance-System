import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import "../../styles/attendance.css";

const AllStudentHistory = () => {
  const { token } = useAuth();

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAllStudentHistory = async () => {
      if (!token) {
        setError("Please login again");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/student-attendance/all",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setAttendance(response.data.attendance || []);

      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load student attendance"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAllStudentHistory();
  }, [token]);

  return (
    <>
      <Navbar />

      <main className="attendance-container">

        <section className="history-header">
          <h1>All Student Attendance</h1>

          <p>
            View attendance history of all students
          </p>
        </section>

        {loading && (
          <div className="attendance-message">
            Loading student attendance...
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && !error && (
          <section className="attendance-table-card">

            <div className="attendance-table-header">

              <h2>Student Attendance History</h2>

              <span className="attendance-count">
                Total: {attendance.length}
              </span>

            </div>

            {attendance.length === 0 ? (
              <div className="no-attendance">
                No student attendance records found.
              </div>
            ) : (
              <div className="table-wrapper">

                <table className="attendance-table">

                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Student Name</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Time</th>
                    </tr>
                  </thead>

                  <tbody>

                    {attendance.map((item, index) => {

                      const date = new Date(item.date);

                      return (
                        <tr key={item._id || index}>

                          <td>
                            {index + 1}
                          </td>

                          <td>
                            {item.studentName ||
                              item.student?.name ||
                              "-"}
                          </td>

                          <td>
                            {item.student?.email ||
                              "-"}
                          </td>

                          <td>
                            <span
                              className={`status-badge ${
                                item.status === "Present"
                                  ? "present"
                                  : "absent"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td>
                            {date.toLocaleDateString(
                              "en-IN"
                            )}
                          </td>

                          <td>
                            {date.toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit"
                              }
                            )}
                          </td>

                        </tr>
                      );

                    })}

                  </tbody>

                </table>

              </div>
            )}

          </section>
        )}

      </main>
    </>
  );
};

export default AllStudentHistory;