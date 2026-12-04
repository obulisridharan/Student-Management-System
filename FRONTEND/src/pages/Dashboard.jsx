
import { useState, useEffect } from "react";

const STUDENT_API = "http://localhost:8080/api/students";
const COURSE_API = "http://localhost:8080/api/courses";
const REPORT_API = "http://localhost:8080/api/reports";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [reports, setReports] = useState([]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("1st Year");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load dashboard data from backend
  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setLoading(true);
      setError("");

      const [studentResponse, courseResponse, reportResponse] =
        await Promise.all([
          fetch(STUDENT_API),
          fetch(COURSE_API),
          fetch(REPORT_API),
        ]);

      if (
        !studentResponse.ok ||
        !courseResponse.ok ||
        !reportResponse.ok
      ) {
        throw new Error("Failed to load dashboard data.");
      }

      const studentData = await studentResponse.json();
      const courseData = await courseResponse.json();
      const reportData = await reportResponse.json();

      setStudents(studentData);
      setCourses(courseData);
      setReports(reportData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Add student to MySQL
  async function addStudent(event) {
    event.preventDefault();

    try {
      setError("");

      const response = await fetch(STUDENT_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          course,
          year,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add student.");
      }

      setName("");
      setEmail("");
      setCourse("");
      setYear("1st Year");
      setShowForm(false);

      await fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete student from MySQL
  async function deleteStudent(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      const response = await fetch(`${STUDENT_API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete student.");
      }

      await fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const academicYears = new Set(
    students.map((student) => student.year).filter(Boolean)
  ).size;

  const totalPresent = reports.reduce(
    (sum, student) => sum + student.present,
    0
  );

  const totalAbsent = reports.reduce(
    (sum, student) => sum + student.absent,
    0
  );

  const totalMarkedDays = totalPresent + totalAbsent;

  const attendancePercentage =
    totalMarkedDays === 0
      ? 0
      : Math.round((totalPresent / totalMarkedDays) * 100);

  return (
    <>
      <header className="topbar">
        <div>
          <h1>Student Dashboard</h1>
          <p>Manage your students in one place.</p>
        </div>

        <span className="admin-badge">Administrator</span>
      </header>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <section className="stats">
        <div className="stat-card">
          <span>Total Students</span>
          <h2>{loading ? "..." : students.length}</h2>
          <p>Registered students</p>
        </div>

        <div className="stat-card">
          <span>Courses</span>
          <h2>{loading ? "..." : courses.length}</h2>
          <p>Available programs</p>
        </div>

        <div className="stat-card">
          <span>Academic Years</span>
          <h2>{loading ? "..." : academicYears}</h2>
          <p>Years with registered students</p>
        </div>

        <div className="stat-card">
          <span>Attendance</span>
          <h2>{loading ? "..." : `${attendancePercentage}%`}</h2>
          <p>
            Present: {totalPresent} | Absent: {totalAbsent}
          </p>
        </div>
      </section>

      <section className="student-section">
        <div className="section-header">
          <div>
            <h2>Student Records</h2>
            <p>View and manage student information.</p>
          </div>

          <button
            className="add-button"
            onClick={() => setShowForm((value) => !value)}
          >
            {showForm ? "Cancel" : "+ Add Student"}
          </button>
        </div>

        {showForm && (
          <form className="student-form" onSubmit={addStudent}>
            <h3>Add New Student</h3>

            <input
              placeholder="Student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
            >
              <option value="">Select Course</option>
              {courses.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>

            <button
              className="add-button"
              type="submit"
              disabled={loading}
            >
              Save Student
            </button>
          </form>
        )}

        <input
          className="search-input"
          placeholder="Search students by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Year</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">Loading students...</td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="6">No students found.</td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>

                    <td>
                      <strong>{student.name}</strong>
                    </td>

                    <td>{student.email}</td>
                    <td>{student.course}</td>

                    <td>
                      <span className="year-badge">
                        {student.year}
                      </span>
                    </td>

                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="record-count">
          Showing {filteredStudents.length} students
        </p>
      </section>
    </>
  );
}

export default Dashboard;
