import React, { useEffect, useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import useApi from "../hooks/useApi";
import LoadingSpinner from "./LoadingSpinner";
import EmptyState from "./EmptyState";
import { useToast } from "../context/ToastContext";
import {
  Users,
  BarChart3,
  Plus,
  TrendingUp,
  BookOpen,
  Award,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Analytics() {
  const { request, loading, error, resetRequestFlag, clearError } = useApi();
  const { showError, showAuthError } = useToast();
  const [data, setData] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isMountedRef = useRef(true);
  const isLoadingRef = useRef(false);

  // Handle errors with toast notifications
  useEffect(() => {
    if (error) {
      if (error.type === "auth") {
        showAuthError(error.message);
        clearError();
      } else if (error.type === "server") {
        showError(error.message);
        clearError();
      } else if (error.type === "general") {
        showError(error.message);
        clearError();
      } else {
        // Fallback for any other error types
        showError(error.message || "An error occurred while loading analytics");
        clearError();
      }
    }
  }, [error, showError, showAuthError, clearError]);

  const load = useCallback(async () => {
    // Prevent multiple simultaneous requests
    if (isLoadingRef.current) return;

    isLoadingRef.current = true;
    try {
      const d = await request("get", "/analytics");
      if (isMountedRef.current && d) {
        setData(d);
      }
    } catch (_) {
      // Error handled by useApi and useEffect above
    } finally {
      if (isMountedRef.current) {
        isLoadingRef.current = false;
      }
    }
  }, [request]);

  const handleRefresh = async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);
    try {
      const d = await request("get", "/analytics");
      if (isMountedRef.current && d) {
        setData(d);
      }
    } catch (_) {
      // Error handled by useApi and useEffect above
    } finally {
      if (isMountedRef.current) {
        setIsRefreshing(false);
      }
    }
  };

  useEffect(() => {
    load();

    // Cleanup function
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  return (
    <div className="container">
      <div className="analytics-header">
        <h2>Analytics Dashboard</h2>
        <p>Overview of your class performance and statistics</p>
        <div className="analytics-actions">
          <button
            onClick={handleRefresh}
            className={`btn btn-secondary ${isRefreshing ? "loading" : ""}`}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh Analytics"}
          </button>
          <Link to="/" className="btn btn-secondary">
            ← Back to Students
          </Link>
        </div>
      </div>

      {loading && (
        <div className="loading-container">
          <LoadingSpinner
            size="xlarge"
            text="Loading analytics..."
            variant="ripple"
          />
        </div>
      )}
      {/* Error handling is now done via toast notifications */}

      {!loading && !error && (!data || data.total === 0) && (
        <EmptyState type="analytics" />
      )}

      {!loading && !error && data && data.total > 0 && (
        <>
          <div className="analytics-grid">
            <div
              className="stat-card total-students"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="stat-icon">
                <Users size={32} />
              </div>
              <div className="stat-content">
                <h3>Total Students</h3>
                <div className="stat-value">{data.total}</div>
                <div className="stat-trend">
                  <TrendingUp size={16} />
                  <span>Active enrollment</span>
                </div>
              </div>
            </div>

            <div className="stat-card" style={{ animationDelay: "0.2s" }}>
              <div className="stat-icon">
                <BarChart3 size={32} />
              </div>
              <div className="stat-content">
                <h3>Subject Performance</h3>
                <div className="subject-averages">
                  {data.averageBySubject.map((s, index) => (
                    <div
                      key={s.subject}
                      className="subject-stat"
                      style={{
                        animationDelay: `${0.3 + index * 0.1}s`,
                        animation: "fadeInUp 0.6s ease-out both",
                      }}
                    >
                      <div className="subject-info">
                        <BookOpen size={16} className="subject-icon" />
                        <span className="subject-name">{s.subject}</span>
                      </div>
                      <div className="subject-metrics">
                        <span className="subject-grade">
                          {Math.round(s.average)}%
                        </span>
                        <span className="subject-count">
                          ({s.count} students)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="stat-card recent-students"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="stat-icon">
                <Plus size={32} />
              </div>
              <div className="stat-content">
                <h3>Recent Additions</h3>
                <div className="recent-list">
                  {data.recent.map((r, index) => (
                    <div
                      key={r.id}
                      className="recent-item"
                      style={{
                        animationDelay: `${0.4 + index * 0.1}s`,
                        animation: "fadeInUp 0.6s ease-out both",
                      }}
                    >
                      <div className="student-info">
                        <div className="student-header">
                          <Award size={16} className="student-icon" />
                          <span className="student-name">{r.name}</span>
                        </div>
                        <span className="student-subject">{r.subject}</span>
                        <span className="student-date">
                          {new Date(r.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="student-grade">{r.grade}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="charts-section">
            <h3 className="charts-title">Performance Charts</h3>

            <div className="charts-grid">
              {/* Subject Performance Bar Chart */}
              <div className="chart-container">
                <h4>Subject Performance Overview</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.averageBySubject}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, "Average"]} />
                    <Bar
                      dataKey="average"
                      fill="#3b82f6"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Grade Distribution Pie Chart */}
              <div className="chart-container">
                <h4>Grade Distribution</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.averageBySubject}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ subject, count }) => `${subject}: ${count}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {data.averageBySubject.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"][
                              index % 4
                            ]
                          }
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
