import React, { useEffect, useState, useCallback, useRef } from "react";
import useApi from "../hooks/useApi";
import { Link, useNavigate } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner";
import EmptyState from "./EmptyState";
import StudentModal from "./StudentModal";
import DeleteModal from "./DeleteModal";
import { useToast } from "../context/ToastContext";
import { Plus, Users, Download, Eye } from "lucide-react";

const subjects = ["All", "Math", "Science", "English", "History"];

export default function StudentList() {
  const { request, loading, error, resetRequestFlag, clearError } = useApi();
  const { showError, showSuccess, showAuthError } = useToast();
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const nav = useNavigate();
  const isMountedRef = useRef(true);

  // Handle errors with toast notifications
  useEffect(() => {
    if (error) {
      if (error.type === "auth") {
        showAuthError(error.message);
        // Clear error after showing toast
        clearError();
      } else if (error.type === "server") {
        showError(error.message);
        clearError();
      } else if (error.type === "general") {
        showError(error.message);
        clearError();
      } else {
        // Fallback for any other error types
        showError(error.message || "An error occurred while loading students");
        clearError();
      }
    }
  }, [error, showError, showAuthError, clearError]);

  const load = useCallback(async () => {
    try {
      const data = await request("get", "/students");
      if (isMountedRef.current && data) {
        setStudents(data.value || data);
      }
    } catch (_) {
      // Error handled by useApi and useEffect above
    }
  }, [request]);

  const handleRefresh = useCallback(async () => {
    // Reset the request flag to allow a fresh request
    resetRequestFlag();
    await load();
  }, [resetRequestFlag, load]);

  useEffect(() => {
    load();

    // Cleanup function
    return () => {
      isMountedRef.current = false;
    };
  }, []); // Only run once on mount

  const filtered = students.filter((s) => {
    if (subject !== "All" && s.subject !== subject) return false;
    if (
      query &&
      !(
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.email.toLowerCase().includes(query.toLowerCase())
      )
    )
      return false;
    return true;
  });

  const handleDelete = async (id) => {
    try {
      await request("delete", `/students/${id}`);
      showSuccess("Student deleted successfully");
      load(); // Reload the list
    } catch (err) {
      // Error handled by useApi
      console.error("Delete failed:", err);
    }
  };

  const openDeleteModal = (student) => {
    setSelectedStudent(student);
    setShowDeleteModal(true);
  };

  const openStudentModal = (student) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };

  const handleEdit = (student) => {
    nav(`/students/${student.id}/edit`);
  };

  const downloadTemplate = () => {
    const csvContent =
      "Name,Email,Subject,Grade\nJohn Doe,john@example.com,Math,85\nJane Smith,jane@example.com,Science,92";
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
    showSuccess("Template downloaded successfully");
  };

  return (
    <div className="container">
      <h2>Students</h2>
      <div className="controls">
        <div className="search-section">
          <input
            className="search-input"
            placeholder="Search name or email..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="subject-filter"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="action-controls">
          <button onClick={downloadTemplate} className="btn btn-secondary">
            <Download className="icon" size={16} />
            Download Template
          </button>
          <button
            onClick={handleRefresh}
            className={`btn btn-refresh ${loading ? "loading" : ""}`}
          >
            Refresh
          </button>
          <button
            onClick={() => nav("/students/batch")}
            className="btn btn-batch"
          >
            <Users className="icon" size={16} />
            Batch Add
          </button>
        </div>
      </div>

      {loading && (
        <div className="loading-container">
          <LoadingSpinner
            size="large"
            text="Loading students..."
            variant="dots"
          />
        </div>
      )}
      {/* Error handling is now done via toast notifications */}

      {!loading && !error && students.length === 0 && (
        <EmptyState type="students" />
      )}

      {!loading && !error && students.length > 0 && (
        <div className={`table-container ${loading ? "loading" : ""}`}>
          {loading && (
            <div className="table-loading-overlay">
              <LoadingSpinner
                size="medium"
                text="Refreshing..."
                variant="dots"
              />
            </div>
          )}
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Grade</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, index) => (
                <tr
                  key={s.id}
                  className="table-row-animated"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.subject}</td>
                  <td>{s.grade}</td>
                  <td>{new Date(s.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => openStudentModal(s)}
                        className="btn btn-secondary"
                        title="View Details"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        onClick={() => handleEdit(s)}
                        className="btn btn-edit"
                        title="Edit Student"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => openDeleteModal(s)}
                        className="btn btn-delete"
                        title="Delete Student"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Student Details Modal */}
      <StudentModal
        student={selectedStudent}
        isOpen={showStudentModal}
        onClose={() => setShowStudentModal(false)}
        onEdit={handleEdit}
        onDelete={openDeleteModal}
      />

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={showDeleteModal}
        studentName={studentToDelete?.name}
        onConfirm={() => {
          handleDelete(studentToDelete.id);
          setShowDeleteModal(false);
          setStudentToDelete(null);
        }}
        onCancel={() => {
          setShowDeleteModal(false);
          setStudentToDelete(null);
        }}
      />
    </div>
  );
}
