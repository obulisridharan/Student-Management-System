
import { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/attendance";

function Attendance() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load attendance for the selected date
  useEffect(() => {
    fetchAttendance();
  }, [date]);

  async function fetchAttendance() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}?date=${date}`
      );

      if (!response.ok) {
        throw new Error("Failed to load attendance.");
      }

      const data = await response.json();
      setRecords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Update one student's attendance
  async function updateStatus(studentId, status) {
    try {
      setSaving(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId: studentId,
          attendanceDate: date,
          status: status,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save attendance.");
      }

      const updatedRecord = await response.json();

      setRecords((previous) =>
        previous.map((record) =>
          record.studentId === studentId
            ? updatedRecord
            : record
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Mark all students Present or Absent
  async function markAll(status) {
    try {
      setSaving(true);
      setError("");

      const updatedRecords = await Promise.all(
        records.map(async (record) => {
          const response = await fetch(API_URL, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              studentId: record.studentId,
              attendanceDate: date,
              status: status,
            }),
          });

          if (!response.ok) {
            throw new Error("Failed to save attendance.");
          }

          return response.json();
        })
      );

      setRecords(updatedRecords);
    } catch (err) {
      setError(err.message);
      await fetchAttendance();
    } finally {
      setSaving(false);
    }
  }

  const filteredRecords = records.filter((student) =>
    `${student.name} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const presentCount = records.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = records.filter(
    (student) => student.status === "Absent"
  ).length;

  const attendancePercentage =
    records.length === 0
      ? 0
      : Math.round((presentCount / records.length) * 100);

  return (
    <section className="student-section">
      <div className="students-heading">
        <div>
          <h1>Attendance Management</h1>
          <p className="page-description">
            Track daily attendance for students.
          </p>
        </div>
      </div>

      <div className="attendance-date">
        <label htmlFor="attendance-date">
          Attendance Date
        </label>

        <input
          id="attendance-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>

      <div className="attendance-summary">
        <div className="attendance-card">
          <span>Total Students</span>
          <h2>{records.length}</h2>
        </div>

        <div className="attendance-card present-card">
          <span>Present</span>
          <h2>{presentCount}</h2>
        </div>

        <div className="attendance-card absent-card">
          <span>Absent</span>
          <h2>{absentCount}</h2>
        </div>

        <div className="attendance-card percentage-card">
          <span>Attendance</span>
          <h2>{attendancePercentage}%</h2>
        </div>
      </div>

      <div className="student-toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search student or course..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="form-actions attendance-actions">
          <button
            className="attendance-present-button"
            onClick={() => markAll("Present")}
            disabled={saving || loading || records.length === 0}
          >
            Mark All Present
          </button>

          <button
            className="attendance-absent-button"
            onClick={() => markAll("Absent")}
            disabled={saving || loading || records.length === 0}
          >
            Mark All Absent
          </button>
        </div>
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Course</th>
              <th>Status</th>
              <th>Mark Attendance</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="empty-message">
                  Loading attendance...
                </td>
              </tr>
            ) : filteredRecords.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-message">
                  No students found.
                </td>
              </tr>
            ) : (
              filteredRecords.map((student, index) => (
                <tr key={student.studentId}>
                  <td>{index + 1}</td>

                  <td>{student.name}</td>

                  <td>{student.course}</td>

                  <td>
                    <span
                      className={`attendance-status ${
                        student.status === "Present"
                          ? "status-present"
                          : student.status === "Absent"
                          ? "status-absent"
                          : ""
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="attendance-present-button"
                        onClick={() =>
                          updateStatus(student.studentId, "Present")
                        }
                        disabled={
                          saving || student.status === "Present"
                        }
                      >
                        Present
                      </button>

                      <button
                        className="attendance-absent-button"
                        onClick={() =>
                          updateStatus(student.studentId, "Absent")
                        }
                        disabled={
                          saving || student.status === "Absent"
                        }
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="attendance-note">
        Showing attendance for {date || "the selected date"}.
        {saving
          ? " Saving changes..."
          : " Attendance is saved in the database."}
      </p>
    </section>
  );
}

export default Attendance;
