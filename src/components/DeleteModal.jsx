import React from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";

export default function DeleteModal({
  isOpen,
  studentName,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div
        className="modal-content delete-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>Delete Student</h3>
          <button className="modal-close" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="delete-warning">
            <div className="warning-icon">
              <AlertTriangle size={48} />
            </div>
            <h4>Are you sure you want to delete this student?</h4>
            <p>
              This action cannot be undone. The student{" "}
              <strong>"{studentName}"</strong> will be permanently removed from
              your class.
            </p>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-delete" onClick={onConfirm}>
            <Trash2 size={16} />
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
}
