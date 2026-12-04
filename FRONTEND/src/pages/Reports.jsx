
import { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/reports";

function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load reports from the backend
  useEffect(() => {
    fetchReports();
  }, []);

  async function fetchReports() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to load reports.");
      }

      const data = await response.json();
      setReports(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredReports = reports.filter((student) =>
    `${student.name} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalStudents = reports.length;

  const totalDays = reports.reduce(
    (sum, student) => sum + student.totalDays,
    0
  );

  const totalPresent = reports.reduce(
    (sum, student) => sum + student.present,
    0
  );

  const totalAbsent = reports.reduce(
    (sum, student) => sum + student.absent,
    0
  );

  const averageAttendance =
    totalDays === 0
      ? 0
      : Math.round((totalPresent / totalDays) * 100);

  // Download report as CSV
  function downloadCSV() {
    if (reports.length === 0) {
      alert("No report data available to download.");
      return;
    }

    const headers = [
      "Student Name",
      "Course",
      "Total Days",
      "Present",
      "Absent",
      "Attendance Percentage",
    ];

    const rows = reports.map((student) => {
      const percentage =
        student.totalDays === 0
          ? 0
          : Math.round(
              (student.present / student.totalDays) * 100
            );

      return [
        student.name,
        student.course,
        student.totalDays,
        student.present,
        student.absent,
        `${percentage}%`,
      ];
    });

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section className="student-section">
      <div className="students-heading">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="page-description">
            View student performance and attendance reports.
          </p>
        </div>

        <button
          className="add-button"
          onClick={downloadCSV}
          disabled={loading || reports.length === 0}
        >
          Download CSV
        </button>
      </div>

      <div className="report-summary">
        <div className="report-card">
          <span>Total Students</span>
          <h2>{totalStudents}</h2>
        </div>

        <div className="report-card">
          <span>Total Present</span>
          <h2 className="report-green">{totalPresent}</h2>
        </div>

        <div className="report-card">
          <span>Total Absent</span>
          <h2 className="report-red">{totalAbsent}</h2>
        </div>

        <div className="report-card">
          <span>Average Attendance</span>
          <h2 className="report-blue">
            {averageAttendance}%
          </h2>
        </div>
      </div>

      <div className="report-section">
        <h2>Attendance Report</h2>

        <input
          className="search-input"
          type="search"
          placeholder="Search student or course..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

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
                <th>Total Days</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Attendance %</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="empty-message">
                    Loading reports...
                  </td>
                </tr>
              ) : filteredReports.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-message">
                    No reports found.
                  </td>
                </tr>
              ) : (
                filteredReports.map((student, index) => {
                  const percentage =
                    student.totalDays === 0
                      ? 0
                      : Math.round(
                          (student.present / student.totalDays) * 100
                        );

                  return (
                    <tr key={student.id}>
                      <td>{index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>{student.totalDays}</td>
                      <td>{student.present}</td>
                      <td>{student.absent}</td>
                      <td>
                        <span
                          className={
                            percentage >= 75
                              ? "report-percentage good"
                              : "report-percentage low"
                          }
                        >
                          {percentage}%
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Reports;
