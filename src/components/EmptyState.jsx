import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, Plus, BarChart3, BookOpen } from "lucide-react";

export default function EmptyState({ type = "students" }) {
  const navigate = useNavigate();

  const getEmptyStateContent = () => {
    switch (type) {
      case "students":
        return {
          icon: <Users size={64} />,
          title: "No Students Yet",
          description:
            "Start building your class by adding your first student. You can add them individually or import multiple students at once.",
          primaryAction: {
            text: "Add First Student",
            onClick: () => navigate("/students/new"),
            icon: <Plus size={20} />,
          },
          secondaryAction: {
            text: "Batch Import",
            onClick: () => navigate("/students/batch"),
            icon: <Users size={20} />,
          },
        };
      case "analytics":
        return {
          icon: <BarChart3 size={64} />,
          title: "No Analytics Available",
          description:
            "Add some students to your class to see performance analytics, subject breakdowns, and insights.",
          primaryAction: {
            text: "Add Students",
            onClick: () => navigate("/students/new"),
            icon: <Plus size={20} />,
          },
          secondaryAction: {
            text: "View Students",
            onClick: () => navigate("/"),
            icon: <BookOpen size={20} />,
          },
        };
      default:
        return {
          icon: <Users size={64} />,
          title: "No Data Available",
          description:
            "Get started by adding some data to see it displayed here.",
          primaryAction: {
            text: "Get Started",
            onClick: () => navigate("/"),
            icon: <Plus size={20} />,
          },
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="empty-state">
      <div className="empty-state-content">
        <div className="empty-state-icon">{content.icon}</div>
        <h3 className="empty-state-title">{content.title}</h3>
        <p className="empty-state-description">{content.description}</p>

        <div className="empty-state-actions">
          <button
            className="btn btn-primary empty-state-btn"
            onClick={content.primaryAction.onClick}
          >
            {content.primaryAction.icon}
            {content.primaryAction.text}
          </button>

          {content.secondaryAction && (
            <button
              className="btn btn-secondary empty-state-btn"
              onClick={content.secondaryAction.onClick}
            >
              {content.secondaryAction.icon}
              {content.secondaryAction.text}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
