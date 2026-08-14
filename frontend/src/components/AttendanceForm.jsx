import { useState } from "react";

const AttendanceForm = ({ onSubmit, loading }) => {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!status) {
      return;
    }

    onSubmit(status);
  };

  return (
    <form className="attendance-form" onSubmit={handleSubmit}>
      <h2>Mark Attendance</h2>

      <div className="attendance-options">
        <label>
          <input
            type="radio"
            name="status"
            value="Present"
            checked={status === "Present"}
            onChange={(e) => setStatus(e.target.value)}
          />
          Present
        </label>

        <label>
          <input
            type="radio"
            name="status"
            value="Absent"
            checked={status === "Absent"}
            onChange={(e) => setStatus(e.target.value)}
          />
          Absent
        </label>
      </div>

      <button
        type="submit"
        disabled={!status || loading}
      >
        {loading ? "Submitting..." : "Submit Attendance"}
      </button>
    </form>
  );
};

export default AttendanceForm;