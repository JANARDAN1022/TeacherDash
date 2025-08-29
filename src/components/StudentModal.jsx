import React from "react";
import {
  X,
  User,
  Mail,
  BookOpen,
  Award,
  Calendar,
  Trash2,
  Edit,
} from "lucide-react";

export default function StudentModal({
  student,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}) {
  if (!isOpen || !student) return null;

  const handleDelete = () => {
    if (onDelete) {
      onDelete(student.id);
      onClose();
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(student);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Student Details</h3>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="student-detail-grid">
            <div className="detail-item">
              <div className="detail-icon">
                <User size={20} />
              </div>
              <div className="detail-content">
                <label>Full Name</label>
                <span>{student.name}</span>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon">
                <Mail size={20} />
              </div>
              <div className="detail-content">
                <label>Email Address</label>
                <span>{student.email}</span>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon">
                <BookOpen size={20} />
              </div>
              <div className="detail-content">
                <label>Subject</label>
                <span>{student.subject}</span>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon">
                <Award size={20} />
              </div>
              <div className="detail-content">
                <label>Grade</label>
                <span className="grade-badge">{student.grade}%</span>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon">
                <Calendar size={20} />
              </div>
              <div className="detail-content">
                <label>Created</label>
                <span>{new Date(student.created_at).toLocaleString()}</span>
              </div>
            </div>

            {student.updated_at && (
              <div className="detail-item">
                <div className="detail-icon">
                  <Calendar size={20} />
                </div>
                <div className="detail-content">
                  <label>Last Updated</label>
                  <span>{new Date(student.updated_at).toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-edit" onClick={handleEdit}>
            <Edit size={16} />
            Edit Student
          </button>
          <button className="btn btn-delete" onClick={handleDelete}>
            <Trash2 size={16} />
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
}
