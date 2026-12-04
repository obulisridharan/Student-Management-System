
import { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/courses";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const emptyForm = {
    name: "",
    code: "",
    duration: "4 Years",
  };

  const [form, setForm] = useState(emptyForm);

  async function fetchCourses() {
    try {
      setLoading(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load courses.");
      }

      const data = await response.json();
      setCourses(data);
      setError("");
    } catch (err) {
      setError("Could not load courses. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    `${course.name} ${course.code}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function openEditForm(course) {
    setForm({
      name: course.name,
      code: course.code,
      duration: course.duration,
    });

    setEditingId(course.id);
    setError("");
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const normalizedCode = form.code.trim().toUpperCase();

    const duplicateCode = courses.some(
      (course) =>
        course.code.toUpperCase() === normalizedCode &&
        course.id !== editingId
    );

    if (duplicateCode) {
      setError("This course code already exists.");
      return;
    }

    const courseData = {
      name: form.name.trim(),
      code: normalizedCode,
      duration: form.duration,
    };

    try {
      const url =
        editingId !== null ? `${API_URL}/${editingId}` : API_URL;

      const method = editingId !== null ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(courseData),
      });

      if (!response.ok) {
        throw new Error("Unable to save course.");
      }

      await fetchCourses();

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      setError("");
    } catch (err) {
      setError("Failed to save course. Please check the backend.");
    }
  }

  async function deleteCourse(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete course.");
      }

      await fetchCourses();
    } catch (err) {
      setError("Failed to delete course.");
    }
  }

  return (
    <section className="student-section">
      <div className="students-heading">
        <div>
          <h1>Course Management</h1>
          <p className="page-description">
            Add, update, search, and manage available courses.
          </p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          + Add Course
        </button>
      </div>

      <div className="student-toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search by course name or code..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <span className="record-count">
          Total Courses: {courses.length}
        </span>
      </div>

      {showForm && (
        <form className="student-form" onSubmit={handleSubmit}>
          <h2>{editingId !== null ? "Edit Course" : "Add New Course"}</h2>

          <div className="form-grid">
            <label>
              Course Name
              <input
                name="name"
                type="text"
                placeholder="e.g. Computer Science"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Course Code
              <input
                name="code"
                type="text"
                placeholder="e.g. CSE101"
                value={form.code}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Course Duration
              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
              >
                <option>1 Year</option>
                <option>2 Years</option>
                <option>3 Years</option>
                <option>4 Years</option>
                <option>6 Months</option>
                <option>3 Months</option>
              </select>
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button className="add-button" type="submit">
              {editingId !== null ? "Save Changes" : "Add Course"}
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

      {error && !showForm && <p className="form-error">{error}</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Course Name</th>
              <th>Course Code</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="empty-message">
                  Loading courses...
                </td>
              </tr>
            ) : (
              <>
                {filteredCourses.map((course, index) => (
                  <tr key={course.id}>
                    <td>{index + 1}</td>
                    <td>{course.name}</td>
                    <td>{course.code}</td>
                    <td>{course.duration}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => openEditForm(course)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deleteCourse(course.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredCourses.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No courses found.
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

export default Courses;
