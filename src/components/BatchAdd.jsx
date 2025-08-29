import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import { Users, Plus, X, Download, Upload } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

export default function BatchAdd() {
  const { request, loading, error } = useApi();
  const [students, setStudents] = useState([
    { name: "", email: "", subject: "Math", grade: "" },
  ]);
  const [errors, setErrors] = useState(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);
  const nav = useNavigate();

  const subjects = ["Math", "Science", "English", "History"];

  const addStudent = () => {
    setStudents([
      ...students,
      { name: "", email: "", subject: "Math", grade: "" },
    ]);
  };

  const removeStudent = (index) => {
    if (students.length > 1) {
      setStudents(students.filter((_, i) => i !== index));
    }
  };

  const updateStudent = (index, field, value) => {
    const newStudents = [...students];
    newStudents[index][field] = value;
    setStudents(newStudents);
  };

  const validateStudents = () => {
    const newErrors = [];

    students.forEach((student, index) => {
      if (!student.name || student.name.trim().length < 2) {
        newErrors.push({
          row: index + 1,
          field: "name",
          message: "Name must be at least 2 characters",
        });
      }
      if (
        !student.email ||
        !student.email.includes("@") ||
        !student.email.includes(".")
      ) {
        newErrors.push({
          row: index + 1,
          field: "email",
          message: "Valid email required (must include @ and .)",
        });
      }
      if (!subjects.includes(student.subject)) {
        newErrors.push({
          row: index + 1,
          field: "subject",
          message: "Invalid subject",
        });
      }
      if (
        !student.grade ||
        Number(student.grade) < 0 ||
        Number(student.grade) > 100
      ) {
        newErrors.push({
          row: index + 1,
          field: "grade",
          message: "Grade must be 0-100",
        });
      }
    });

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(null);
    setSuccess(false);
    setValidationErrors([]);

    const validationErrors = validateStudents();
    if (validationErrors.length > 0) {
      setValidationErrors(validationErrors);
      return;
    }

    try {
      const promises = students.map((student) =>
        request("post", "/students", {
          name: student.name,
          email: student.email,
          subject: student.subject,
          grade: Number(student.grade),
        })
      );

      await Promise.all(promises);
      setSuccess(true);
      setTimeout(() => {
        nav("/");
      }, 2000);
    } catch (err) {
      setErrors(
        err.response?.data?.error ||
          JSON.stringify(err.response?.data) ||
          "Batch add failed"
      );
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const csvData = event.target.result;
          const lines = csvData.split("\n");
          const newStudents = lines
            .slice(1)
            .filter((line) => line.trim())
            .map((line) => {
              const [name, email, subject, grade] = line
                .split(",")
                .map((field) => field.trim());
              return {
                name: name || "",
                email: email || "",
                subject: subject || "Math",
                grade: grade || "",
              };
            });
          if (newStudents.length > 0) {
            setStudents(newStudents);
          }
        } catch (err) {
          setErrors("Invalid CSV format. Please use: Name,Email,Subject,Grade");
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="container">
      <div className="form-header">
        <h2>Batch Add Students</h2>
        <p>Add multiple students to your class at once</p>
      </div>

      <div className="batch-form">
        <div className="batch-controls">
          <button
            type="button"
            onClick={addStudent}
            className="btn btn-primary"
          >
            <Plus size={16} className="icon" />
            Add Student Row
          </button>

          <div className="file-controls">
            <label className="btn btn-secondary file-upload">
              <Upload size={16} className="icon" />
              Upload CSV
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                style={{ display: "none" }}
              />
            </label>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {loading && (
            <div className="loading-container">
              <LoadingSpinner
                size="large"
                text="Adding students..."
                variant="bars"
              />
            </div>
          )}
          <div className="students-grid scrollable">
            {students.map((student, index) => (
              <div key={index} className="student-row">
                <div className="student-header">
                  <h4>Student {index + 1}</h4>
                  {students.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeStudent(index)}
                      className="remove-btn"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div className="student-fields">
                  <div className="form-field">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      value={student.name}
                      onChange={(e) =>
                        updateStudent(index, "name", e.target.value)
                      }
                      placeholder="Enter student's full name"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      value={student.email}
                      onChange={(e) =>
                        updateStudent(index, "email", e.target.value)
                      }
                      placeholder="Enter student's email"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>Subject *</label>
                    <select
                      value={student.subject}
                      onChange={(e) =>
                        updateStudent(index, "subject", e.target.value)
                      }
                      required
                    >
                      {subjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Grade *</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={student.grade}
                      onChange={(e) =>
                        updateStudent(index, "grade", e.target.value)
                      }
                      placeholder="0-100"
                      required
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {errors && <div className="error-message">{errors}</div>}

          {validationErrors.length > 0 && (
            <div className="validation-errors">
              <h4>Please fix the following errors:</h4>
              <div className="error-list">
                {validationErrors.map((error, index) => (
                  <div key={index} className="error-item">
                    <span className="error-row">Row {error.row}:</span>
                    <span className="error-field">{error.field}</span>
                    <span className="error-message">{error.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {success && (
            <div className="success-message">
              Successfully added {students.length} student(s)! Redirecting...
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={() => nav("/")}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading
                ? "Adding Students..."
                : `Add ${students.length} Student(s)`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
