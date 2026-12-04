
import { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/students";
const COURSE_API = "http://localhost:8080/api/courses";

function Students() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [coursesLoading, setCoursesLoading] = useState(true);

  const emptyForm = {
    name: "",
    email: "",
    course: "",
    year: "1st Year",
  };

  const [form, setForm] = useState(emptyForm);

  // Load students from MySQL
  async function fetchStudents() {
    try {
      setLoading(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load students.");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError("Could not load students. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  // Load available courses from Courses module
  async function fetchCourses() {
    try {
      setCoursesLoading(true);

      const response = await fetch(COURSE_API);

      if (!response.ok) {
        throw new Error("Unable to load courses.");
      }

      const data = await response.json();
      setCourses(data);
    } catch (err) {
      setError("Could not load available courses.");
    } finally {
      setCoursesLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, []);

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");

    fetchCourses();
    setShowForm(true);
  }

  function openEditForm(student) {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      year: student.year,
    });

    setEditingId(student.id);
    setError("");

    fetchCourses();
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() ===
          form.email.trim().toLowerCase() &&
        student.id !== editingId
    );

    if (duplicateEmail) {
      setError("This email address is already registered.");
      return;
    }

    if (!courses.some((item) => item.name === form.course)) {
      setError("Please select an available course.");
      return;
    }

    const studentData = {
      name: form.name.trim(),
      email: form.email.trim(),
      course: form.course,
      year: form.year,
    };

    try {
      const url =
        editingId !== null
          ? `${API_URL}/${editingId}`
          : API_URL;

      const method =
        editingId !== null ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentData),
      });

      if (!response.ok) {
        throw new Error("Unable to save student.");
      }

      await fetchStudents();

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      setError("");
    } catch (err) {
      setError("Failed to save student. Please check the backend.");
    }
  }

  async function deleteStudent(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete student.");
      }

      await fetchStudents();
    } catch (err) {
      setError("Failed to delete student.");
    }
  }

  return (
    <section className="student-section">
      <div className="students-heading">
        <div>
          <h1>Student Management</h1>
          <p className="page-description">
            Manage student records, courses, and academic years.
          </p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          + Add Student
        </button>
      </div>

      <div className="student-toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search by name, email, or course..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <span className="record-count">
          Total Students: {students.length}
        </span>
      </div>

      {showForm && (
        <form className="student-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Student" : "Add New Student"}
          </h2>

          <div className="form-grid">
            <label>
              Full Name
              <input
                name="name"
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address
              <input
                name="email"
                type="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Available Courses
              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                required
                disabled={coursesLoading || courses.length === 0}
              >
                <option value="">
                  {coursesLoading
                    ? "Loading courses..."
                    : courses.length === 0
                    ? "No courses available"
                    : "Select a course"}
                </option>

                {courses.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name} ({item.code})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Academic Year
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button
              className="add-button"
              type="submit"
              disabled={coursesLoading || courses.length === 0}
            >
              {editingId !== null ? "Save Changes" : "Add Student"}
            </button>

            <button
              className="secondary-button"
              type="button"
              onClick={() => {
                setShowForm(false);
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {error && !showForm && (
        <p className="form-error">{error}</p>
      )}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Academic Year</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="empty-message">
                  Loading students...
                </td>
              </tr>
            ) : (
              <>
                {filteredStudents.map((student, index) => (
                  <tr key={student.id}>
                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>{student.year}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => openEditForm(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deleteStudent(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      No students found.
                    </td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Students;
