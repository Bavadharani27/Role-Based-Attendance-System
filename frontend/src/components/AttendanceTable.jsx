const AttendanceTable = ({ attendance, title = "Attendance History" }) => {
  return (
    <div className="attendance-table-container">

      <h2>{title}</h2>

      {attendance.length === 0 ? (
        <p className="no-attendance">
          No attendance records found
        </p>
      ) : (
        <table className="attendance-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>

                <td>
                  {item.studentName || item.teacherName || "-"}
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

                <td>
                  {new Date(item.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
};

export default AttendanceTable;